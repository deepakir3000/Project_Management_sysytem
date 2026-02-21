export default function ProjectView({ project }) {
  return (
    <div className="space-y-3">
      <div>
        <p className="text-sm text-gray-500">Title</p>
        <p className="font-medium">{project.title}</p>
      </div>

      <div>
        <p className="text-sm text-gray-500">Description</p>
        <p>{project.description}</p>
      </div>

      <div className="flex gap-6">
        <div>
          <p className="text-sm text-gray-500">Status</p>
          <p>{project.status}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Priority</p>
          <p>{project.priority}</p>
        </div>
      </div>
    </div>
  );
}