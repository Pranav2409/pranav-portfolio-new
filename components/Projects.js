export default function Projects() {
  return (
    <section className="py-20 text-center">
      <h2 className="text-3xl font-bold">Projects</h2>

      <div className="grid md:grid-cols-3 gap-6 mt-10 px-10">

        <div className="bg-gray-900 p-6 rounded-xl hover:scale-105 transition">
          <h3 className="text-xl font-semibold">Finance Dashboard</h3>
          <p className="text-gray-400 mt-2">
            React + Spring Boot analytics dashboard
          </p>
        </div>

      </div>
    </section>
  );
}