function tokenize(value) {
  return String(value || "")
    .toLowerCase()
    .split(/[^a-z0-9]+/g)
    .filter(Boolean);
}

export function matchAlumni({ profile, roadmap, alumni }) {
  const userSkills = new Set([
    ...(profile?.skills || []),
    ...(roadmap?.timeline?.flatMap((item) => item.skills) || []),
    ...(profile?.strengths || []),
  ].map((skill) => skill.toLowerCase()));

  const interestTokens = tokenize(profile?.careerInterest);
  const careerTokens = tokenize(roadmap?.career_goal);
  const recommendedCareerNames = (profile?.recommended_careers || []).map((career) => career.title.toLowerCase());

  return alumni
    .map((person) => {
      const alumniTokens = tokenize([person.industry, person.position, person.career_path].join(" "));
      const matchedSkills = person.skills.filter((skill) => userSkills.has(String(skill).toLowerCase()));
      let score = 42 + matchedSkills.length * 10;

      if (alumniTokens.some((token) => interestTokens.includes(token))) score += 12;
      if (alumniTokens.some((token) => careerTokens.includes(token))) score += 10;
      if (recommendedCareerNames.some((career) => alumniTokens.some((token) => career.includes(token)))) score += 10;
      if (matchedSkills.length >= 2) score += 6;
      score = Math.max(45, Math.min(99, score));

      const reasonParts = [];
      if (person.industry && profile?.careerInterest) {
        reasonParts.push(`You share interest in ${profile.careerInterest.toLowerCase()}-aligned careers.`);
      }
      if (matchedSkills.length > 0) {
        reasonParts.push(`Your profile overlaps on ${matchedSkills.slice(0, 2).join(" and ")}.`);
      }
      reasonParts.push(`Their path in ${person.industry.toLowerCase()} can help inform your next steps.`);

      return {
        name: person.name,
        university: person.university,
        company: person.company,
        position: person.position,
        industry: person.industry,
        match_score: score,
        reason: reasonParts.join(" "),
      };
    })
    .sort((a, b) => b.match_score - a.match_score);
}
