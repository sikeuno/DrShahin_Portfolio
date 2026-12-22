import React, { useState, useMemo } from "react";
import { publications, conferences } from "../Data/academicData";

function AcademicPortfolio() {
  const [activeTab, setActiveTab] = useState("publications");
  const [activeFilter, setActiveFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 4;

  // Filter conference records
  const filteredConferences = useMemo(() => {
    if (activeFilter === "All") return conferences;

    return conferences.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  // Select active data
  const data =
    activeTab === "publications" ? publications : filteredConferences;

  // Pagination
  const totalPages = Math.ceil(data.length / itemsPerPage);

  const currentItems = data.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  // Change tab
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setCurrentPage(1);
    setActiveFilter("All");
  };

  // Change conference filter
  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setCurrentPage(1);
  };

  return (
    <section name="Portfolio" className="w-full py-16 px-5">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <p className="text-purple-600 font-semibold mb-2">
            Academic Achievements
          </p>

          <h2 className="text-3xl md:text-4xl font-bold">Academic Portfolio</h2>

          <p className="text-gray-500 mt-3">
            Research Publications & Academic Conferences
          </p>
        </div>

        {/* Main Tabs */}
        <div className="flex justify-center mb-8">
          <div className="flex gap-2 p-1 bg-gray-100 rounded-full">
            <button
              onClick={() => handleTabChange("publications")}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeTab === "publications"
                  ? "bg-purple-600 text-white shadow"
                  : "text-gray-600 hover:text-purple-600"
              }`}
            >
              Publications ({publications.length})
            </button>

            <button
              onClick={() => handleTabChange("conferences")}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeTab === "conferences"
                  ? "bg-purple-600 text-white shadow"
                  : "text-gray-600 hover:text-purple-600"
              }`}
            >
              Conferences ({conferences.length})
            </button>
          </div>
        </div>

        {/* Conference Filters */}
        {activeTab === "conferences" && (
          <div className="flex justify-center flex-wrap gap-3 mb-8">
            {["All", "International", "National"].map((filter) => (
              <button
                key={filter}
                onClick={() => handleFilterChange(filter)}
                className={`px-5 py-2 rounded-full text-sm font-medium border transition-all ${
                  activeFilter === filter
                    ? "bg-purple-600 text-white border-purple-600"
                    : "border-gray-300 text-gray-600 hover:border-purple-500 hover:text-purple-600"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        )}

        {/* Record Count */}
        <p className="text-sm text-gray-500 mb-5">
          Showing {currentItems.length} of {data.length} records
        </p>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentItems.map((item) => (
            <article
              key={item.id}
              className="p-6 rounded-xl border border-gray-200 bg-white hover:border-purple-400 hover:shadow-lg transition-all duration-300"
            >
              {/* Type */}
              <span className="inline-block text-xs font-semibold text-purple-700 bg-purple-50 px-3 py-1 rounded-full">
                {activeTab === "publications"
                  ? item.type || "Research Publication"
                  : item.category || item.event}
              </span>

              {/* Title */}
              <h3 className="text-lg font-bold mt-4 leading-relaxed">
                {item.title}
              </h3>

              {/* Journal / Institution */}
              <p className="text-gray-600 mt-3 font-medium">
                {activeTab === "publications" ? item.journal : item.college}
              </p>

              {/* Year */}
              <p className="text-sm text-gray-400 mt-2">
                {item.date || item.year}
              </p>

              {/* Additional Publication Details */}
              {activeTab === "publications" && (
                <div className="mt-4 space-y-2 text-sm text-gray-500">
                  {item.authors && (
                    <p>
                      <span className="font-semibold text-gray-700">
                        Authors:
                      </span>{" "}
                      {item.authors}
                    </p>
                  )}

                  {item.identifier && (
                    <p>
                      <span className="font-semibold text-gray-700">
                        ISSN / ISBN:
                      </span>{" "}
                      {item.identifier}
                    </p>
                  )}

                  {item.volume && (
                    <p>
                      <span className="font-semibold text-gray-700">
                        Volume:
                      </span>{" "}
                      {item.volume}
                    </p>
                  )}

                  {item.pages && (
                    <p>
                      <span className="font-semibold text-gray-700">
                        Pages:
                      </span>{" "}
                      {item.pages}
                    </p>
                  )}

                  {item.impactFactor && (
                    <p>
                      <span className="font-semibold text-gray-700">
                        Impact Factor:
                      </span>{" "}
                      {item.impactFactor}
                    </p>
                  )}
                </div>
              )}

              {/* Conference Event Details */}
              {activeTab === "conferences" && item.event && (
                <p className="text-sm text-gray-500 mt-4">{item.event}</p>
              )}

              {/* Link */}
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-5 text-purple-600 text-sm font-semibold hover:underline"
                >
                  View Publication ↗
                </a>
              )}
            </article>
          ))}
        </div>

        {/* Empty State */}
        {currentItems.length === 0 && (
          <p className="text-center text-gray-500 py-10">No records found.</p>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-10">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
              className="px-4 py-2 rounded-lg border border-gray-300 text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:border-purple-500"
            >
              Previous
            </button>

            <span className="text-sm text-gray-600">
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
              className="px-4 py-2 rounded-lg border border-gray-300 text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:border-purple-500"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default AcademicPortfolio;
