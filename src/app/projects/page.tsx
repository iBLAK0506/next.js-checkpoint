import Image from "next/image";

export default function Projects() {
  return (
    <main className="min-h-screen px-4 py-12 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100">
      <h1 className="text-3xl font-bold mb-6">My Projects</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">Project One</h2>

          <p className="text-sm">
            <img
              src="https://colorlib.com/wp/wp-content/uploads/sites/2/free-directory-website-template.jpg"
              alt="Project One"
              width={500}
              height={300}
              className="rounded-lg mb-4"
            />
            This is a brief description of the first project. It showcases my
            skills in web development and design.
          </p>
        </div>
        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">Project Two</h2>
          <p className="text-sm">
            <img
              src="https://cdns.apptivo.com/site/v13.0.12/images/conversion-img.png"
              alt="Project One"
              width={500}
              height={300}
              className="rounded-lg mb-4"
            />
            This is another project that highlights my expertise in building
            scalable applications. It includes features like user
            authentication, data management, and responsive design.
          </p>
        </div>
        <div className="bg-gray-100 dark:bg-gray-800 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">Project Three</h2>
          <img
            src="https://uicookies.com/wp-content/uploads/2018/08/cryptian-free-bank-website-templates.jpg"
            alt="Project One"
            width={500}
            height={300}
            className="rounded-lg mb-4"
          />
          <p className="text-sm">
            This project is focused on creating a user-friendly interface for
            managing tasks and projects. It utilizes modern web technologies to
            ensure a smooth user experience.
          </p>
        </div>
      </div>
    </main>
  );
}
