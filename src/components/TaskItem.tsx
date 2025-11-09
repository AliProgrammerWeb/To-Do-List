import { FaPen, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { useTaskDispatch } from "../hooks/reduxHooks";
import { deleteTodo, toggleTodo } from "../store/todoSlice";
import EditModal from "./EditModal";
import { useState } from "react";
import { Todo } from "../utils/typesAndInterface";

const TaskItem: React.FC<Todo> = ({
  id,
  title,
  description,
  dueDate,
  completed,
}) => {
  const [editModalOpen, setEditModalOpen] = useState<boolean>(false);
  const MySwal = withReactContent(Swal);
  const dispatch = useTaskDispatch();

  const onToggle = () => {
    dispatch(toggleTodo(id));
  };
  const onEdit = () => {
    setEditModalOpen(true);
  };
  const onDelete = (id: number) => {
    MySwal.fire({
      title: "Are you sure?",
      text: "This task will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(deleteTodo(id)); // or remove from IndexedDB
        MySwal.fire("Deleted!", "Your task has been removed.", "success");
      }
    });
  };

  return (
    <>
      <li className={`border border-charcoal p-3 rounded-lg lg:px-20 px-3 shadow-md `}>
        <div className={` flex justify-between mb-3`}>
          <div className="flex gap-2 ml-4">
            <button onClick={onEdit} aria-label="Edit Task">
              <FaPen className="mx-1 text-sky-400 cursor-pointer" />
            </button>
            <button onClick={() => onDelete(id)} aria-label="Delete Task">
              <FaTrash className="mx-1 text-red-500 cursor-pointer" />
            </button>
          </div>
          <div className={`date`}>
            <span className={`text-date-text text-sm `}>
              {dueDate ? new Date(dueDate).toLocaleDateString() : "No due date"}
            </span>
          </div>
        </div>
        <div className="flex flex-col">
          <div className="flex items-center  mb-2">
            <input
              type="checkbox"
              checked={completed}
              onChange={onToggle}
              className="mr-2"
            />
            <h4
              className={`title text-lg font-semibold text-textHint  whitespace-nowrap text-ellipsis overflow-hidden ${
                completed ? "line-through  " : ""
              }`}
            >
              {title}
            </h4>
          </div>
          <p
            className={`text-left text-sm  min-h-[21px] max-h-[150px] overflow-y-auto scroll-smooth ml-8 ${
              completed ? "line-through text-textDisabled" : "text-textSecondary"
            }`}
          >
            {description}
          </p>
        </div>
      </li>
      <EditModal
        open={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        initialTitle={title}
        initialDescription={description}
        initialDueDate={dueDate || ""}
        id={id}
      />
    </>
  );
};

export default TaskItem;
