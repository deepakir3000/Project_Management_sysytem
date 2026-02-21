import { FaEdit, FaTrash, FaEye } from "react-icons/fa";
import { useDeleteProjectMutation } from "../../services/projectApi";

export default function ProjectTable({ projects, onEdit, onView }) {
  const [deleteProject] = useDeleteProjectMutation();

  return (
    <table className="w-full bg-white rounded shadow overflow-hidden">
      <thead className="bg-gray-100 text-left">
        <tr>
          <th className="p-3">Title</th>
          <th className="p-3">Status</th>
          <th className="p-3">Priority</th>
          <th className="p-3 text-center">Actions</th>
        </tr>
      </thead>

      <tbody>
        {projects.map((p) => (
          <tr key={p.id} className="border-t hover:bg-gray-50">
            <td className="p-3">{p.title}</td>
            <td className="p-3">{p.status}</td>
            <td className="p-3">{p.priority}</td>
            <td className="p-3 flex justify-center gap-4">
              <FaEye
                className="text-red-500 cursor-pointer"
                onClick={() => onView(p)}
              />
              <FaEdit
                className="text-green-500 cursor-pointer"
                onClick={() => onEdit(p)}
              />
              <FaTrash
                className="text-red-500 cursor-pointer"
                onClick={() => deleteProject(p.id)}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}