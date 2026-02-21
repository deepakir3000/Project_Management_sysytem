import { useForm } from "react-hook-form";
import {
  useCreateProjectMutation,
  useUpdateProjectMutation,
} from "../../services/projectApi";

export default function ProjectForm({ defaultValues, onClose }) {
  const { register, handleSubmit } = useForm({
    defaultValues: defaultValues || {
      status: "pending",
      priority: "medium",
    },
  });

  const [createProject, { isLoading: creating }] =
    useCreateProjectMutation();

  const [updateProject, { isLoading: updating }] =
    useUpdateProjectMutation();

  const onSubmit = async (data) => {
    if (defaultValues?.id) {
      await updateProject({ id: defaultValues.id, ...data });
    } else {
      await createProject(data);
    }
    onClose();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <input
        {...register("title", { required: true })}
        placeholder="Project Title"
        className="w-full border p-2 rounded"
      />

      <textarea
        {...register("description")}
        placeholder="Project Description"
        className="w-full border p-2 rounded"
      />

      <div className="flex gap-4">
        <select
          {...register("status")}
          className="w-full border p-2 rounded"
        >
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <select
          {...register("priority")}
          className="w-full border p-2 rounded"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <button className="w-full bg-red-600 text-white py-2 rounded">
        {creating || updating ? "Saving..." : "Save Project"}
      </button>
    </form>
  );
}