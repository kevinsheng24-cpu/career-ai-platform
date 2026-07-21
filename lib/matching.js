function tokenize(values) {
  return values
    .flatMap((value) => String(value).toLowerCase().split(/[^a-z0-9]+/g))
    .filter(Boolean);
}

export function matchInternships({ profile, roadmap, internships }) {
  const userSkills = new Set([
    ...(profile?.skills || []),
    ...(roadmap?.timeline?.flatMap((item) => item.skills) || []),
    ...(profile?.strengths || []),
  ].map((skill) => skill.toLowerCase()));

  const careerGoal = String(roadmap?.career_goal || "").toLowerCase();
  const careerInterest = String(profile?.major || profile?.careerInterest || "").toLowerCase();
  const goalTokens = tokenize([careerGoal, careerInterest]);

  return internships
    .map((internship) => {
      const requiredSkills = internship.required_skills || [];
      const matches = requiredSkills.filter((skill) => userSkills.has(skill.toLowerCase()));
      const missing_skills = requiredSkills.filter((skill) => !userSkills.has(skill.toLowerCase()));

      let score = 40 + matches.length * 12;
      if (internship.career_type.toLowerCase().includes(careerInterest)) score += 10;
      if (tokenize([internship.position, internship.industry, internship.career_type]).some((token) => goalTokens.includes(token))) {
        score += 8;
      }
      if (matches.length >= 3) score += 8;
      score = Math.max(45, Math.min(98, score));

      const reasonParts = [];
      if (matches.length > 0) {
        reasonParts.push(`Your background matches ${matches.slice(0, 2).join(" and ")}.`);
      }
      if (careerGoal) {
        reasonParts.push(`This role aligns with your career goal.`);
      }

      return {
        company: internship.company,
        position: internship.position,
        industry: internship.industry,
        location: internship.location,
        duration: internship.duration,
        description: internship.description,
        match_score: score,
        reason: reasonParts.join(" ") || "This role matches your profile and roadmap.",
        missing_skills,
      };
    })
    .sort((a, b) => b.match_score - a.match_score);
}
