export default function Skills() {
  const skills = ["Java", "React", "SQL", "Spring Boot", "Python", "MongoDB"];

  return (
    <section className="py-20 text-center">
      <h2 className="text-3xl font-bold">Skills</h2>

      <div className="flex flex-wrap justify-center gap-4 mt-6">
        {skills.map((skill, i) => (
          <div key={i} className="px-4 py-2 bg-gray-800 rounded-lg">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}