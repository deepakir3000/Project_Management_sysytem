import { useState, useEffect } from "react";
import { FaPlus } from "react-icons/fa";
import { useGetProjectsQuery } from "../../services/projectApi";
import ProjectTable from "./ProjectTable";
import ProjectForm from "./ProjectForm";
import ProjectView from "./ProjectView";
import Modal from "../../components/Modal";

export default function Projects() {
  const [filters, setFilters] = useState({
    status: "",
    priority: "",
  });

  const [debouncedFilters, setDebouncedFilters] = useState(filters);

  const [modalType, setModalType] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  // Debounce (500ms)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedFilters(filters);
    }, 500);

    return () => clearTimeout(timer);
  }, [filters]);

  const { data, isLoading, error } =
    useGetProjectsQuery(debouncedFilters);

  return (
    <div className="p-6">
      {/* Header + Create Button */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Projects</h2>

        <button
          onClick={() => {
            setSelectedProject(null);
            setModalType("create");
          }}
          className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
        >
          <FaPlus /> Create Project
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-4 mb-5">
        <select
          value={filters.status}
          onChange={(e) =>
            setFilters({ ...filters, status: e.target.value })
          }
          className="border p-2 rounded w-48"
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <select
          value={filters.priority}
          onChange={(e) =>
            setFilters({ ...filters, priority: e.target.value })
          }
          className="border p-2 rounded w-48"
        >
          <option value="">All Priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      {/* States */}
      {isLoading && (
        <div className="text-gray-500">Loading projects...</div>
      )}

      {error && (
        <div className="text-red-500">
          Failed to load projects.
        </div>
      )}

      {/* Table */}
      {data && (
        <ProjectTable
          projects={data}
          onEdit={(project) => {
            setSelectedProject(project);
            setModalType("edit");
          }}
          onView={(project) => {
            setSelectedProject(project);
            setModalType("view");
          }}
        />
      )}

      {/* Create Modal */}
      {modalType === "create" && (
        <Modal
          title="Create Project"
          onClose={() => setModalType(null)}
        >
          <ProjectForm onClose={() => setModalType(null)} />
        </Modal>
      )}

      {/* Edit Modal */}
      {modalType === "edit" && (
        <Modal
          title="Edit Project"
          onClose={() => setModalType(null)}
        >
          <ProjectForm
            defaultValues={selectedProject}
            onClose={() => setModalType(null)}
          />
        </Modal>
      )}

      {/* View Modal */}
      {modalType === "view" && (
        <Modal
          title="Project Details"
          onClose={() => setModalType(null)}
        >
          <ProjectView project={selectedProject} />
        </Modal>
      )}
    </div>
  );
}