import { useLoaderData, useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaMapMarker } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const JobPage = ({ deleteJob }) => {
  const navigate = useNavigate();
  const job = useLoaderData();

  const onDeleteClick = (jobId) => {
    const confirm = window.confirm(
      'Are you sure you want to delete this listing?'
    );

    if (!confirm) return;

    deleteJob(jobId);

    toast.success('Job deleted successfully');

    navigate('/jobs');
  };

  return (
    <>
      {/* Back Button */}
      <section className="bg-white border-b border-gray-200">
        <div className="container m-auto py-6 px-6">
          <Link
            to="/jobs"
            className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium transition duration-200"
          >
            <FaArrowLeft className="mr-2" />
            Back to Job Listings
          </Link>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-indigo-50 min-h-screen py-10">
        <div className="container m-auto px-6">

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Left Content */}
            <main className="lg:col-span-2 space-y-6">

              {/* Hero Card */}
              <div className="bg-white rounded-2xl shadow-lg p-8">

                <div className="flex flex-col md:flex-row md:items-center md:justify-between">

                  <div>
                    <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wide mb-2">
                      {job.type}
                    </p>

                    <h1 className="text-4xl font-bold text-gray-800 mb-4">
                      {job.title}
                    </h1>

                    <div className="flex items-center text-orange-600 text-lg">
                      <FaMapMarker className="mr-2" />
                      {job.location}
                    </div>
                  </div>

                  <div className="mt-6 md:mt-0">
                    <div className="bg-indigo-100 text-indigo-700 px-6 py-4 rounded-xl text-center">
                      <p className="text-sm font-medium uppercase">
                        Salary
                      </p>

                      <p className="text-2xl font-bold mt-1">
                        {job.salary}
                      </p>
                    </div>
                  </div>

                </div>

              </div>

              {/* Description Card */}
              <div className="bg-white rounded-2xl shadow-lg p-8">

                <h2 className="text-2xl font-bold text-indigo-700 mb-6">
                  Job Description
                </h2>

                <p className="text-gray-700 leading-8 text-lg">
                  {job.description}
                </p>

              </div>

            </main>

            {/* Sidebar */}
            <aside className="space-y-6">

              {/* Company Info */}
              <div className="bg-white rounded-2xl shadow-lg p-6">

                <h3 className="text-2xl font-bold text-gray-800 mb-6">
                  Company Info
                </h3>

                <h2 className="text-xl font-semibold text-indigo-700 mb-3">
                  {job.company.name}
                </h2>

                <p className="text-gray-600 leading-7 mb-6">
                  {job.company.description}
                </p>

                <div className="border-t border-gray-200 pt-5">

                  <div className="mb-5">
                    <h4 className="font-semibold text-gray-700 mb-2">
                      Contact Email
                    </h4>

                    <div className="bg-indigo-50 text-indigo-700 p-3 rounded-lg break-all">
                      {job.company.contactEmail}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-700 mb-2">
                      Contact Phone
                    </h4>

                    <div className="bg-indigo-50 text-indigo-700 p-3 rounded-lg">
                      {job.company.contactPhone}
                    </div>
                  </div>

                </div>

              </div>

              {/* Manage Job */}
              <div className="bg-white rounded-2xl shadow-lg p-6">

                <h3 className="text-2xl font-bold text-gray-800 mb-6">
                  Manage Job
                </h3>

                <Link
                  to={`/edit-job/${job.id}`}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-center font-semibold py-3 px-4 rounded-xl transition duration-200 block"
                >
                  Edit Job
                </Link>

                <button
                  onClick={() => onDeleteClick(job.id)}
                  className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-4 rounded-xl transition duration-200 mt-4"
                >
                  Delete Job
                </button>

              </div>

            </aside>

          </div>

        </div>
      </section>
    </>
  );
};

const jobLoader = async ({ params }) => {
  const res = await fetch(`/api/jobs/${params.id}`);
  const data = await res.json();
  return data;
};

export { JobPage as default, jobLoader };