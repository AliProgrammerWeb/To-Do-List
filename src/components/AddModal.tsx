import React, { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";
import { addTodo } from "../store/todoSlice";
import { useTaskDispatch } from "../hooks/reduxHooks";
import type { Todo } from "../utils/typesAndInterface";

type AddModalProps = {
  open: boolean;
  onClose: () => void;
  initialTitle?: string;
};

export default function AddModal({
  open,
  onClose,
  initialTitle = "",
}: AddModalProps) {
  const titleRef = useRef<HTMLInputElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  const [title, setTitle] = useState(initialTitle);
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState<string | "">("");
  const [errors, setErrors] = useState<{ title?: string }>({});

  const dispatch = useTaskDispatch();

  useEffect(() => {
    if (open) {
      setTitle(initialTitle);
      setDescription("");
      setDueDate("");
      setErrors({});
      requestAnimationFrame(() => titleRef.current?.focus());
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open, initialTitle]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!open) return;
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  function onAdd(task: Todo) {
    dispatch(addTodo(task));
  }
  function validate() {
    const errs: { title?: string } = {};
    if (!title.trim()) errs.title = "Title is required";
    else if (title.trim().length > 200) errs.title = "Title is too long";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    if (!validate()) return;
    const task: Todo = {
      id: Math.floor(Math.random() * 1000),
      title: title.trim(),
      description: description.trim() || undefined,
      dueDate: dueDate ? dueDate : null,
      completed: false,
    };
    onAdd(task);
    onClose();
  }

  function onOverlayClick(e: React.MouseEvent) {
    if (e.target === overlayRef.current) onClose();
  }

  if (!open) return null;

  const modal = (
    <div
      ref={overlayRef}
      onMouseDown={onOverlayClick}
      aria-modal="true"
      role="dialog"
      aria-label="Add task"
      className="fixed inset-0 backdrop-blur-sm  flex items-center justify-center z-50 p-4"
    >
      <div
        onMouseDown={(e) => e.stopPropagation()}
        className="w-full max-w-[600px] bg-bgContrast rounded-md shadow-elevation-high p-5"
      >
        <header className="flex justify-between items-center mb-2">
          <h2 className="m-0 text-lg font-medium text-textHint">Add Task</h2>
          <button
            aria-label="Close"
            onClick={onClose}
            className="bg-transparent border-0 text-xl leading-none cursor-pointer"
            type="button"
          >
            ×
          </button>
        </header>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="modal-label">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              ref={titleRef}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task title"
              aria-invalid={!!errors.title}
              aria-describedby={errors.title ? "title-error" : undefined}
              className="modal-input"
            />
            {errors.title ? (
              <div
                id="title-error"
                role="alert"
                className="text-red-600 mt-1.5 text-sm"
              >
                {errors.title}
              </div>
            ) : null}
          </div>

          <div className="mb-3">
            <label className="modal-label">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional details"
              rows={3}
              className="modal-input resize-y"
            />
          </div>

          <div className="flex gap-3 mb-3">
            <div className="flex-1">
              <label className="modal-label">Due date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="modal-input "
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="button-outline text-textPrimary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="button-primary py-2 px-3 rounded-md"
            >
              Add Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return typeof document !== "undefined"
    ? ReactDOM.createPortal(modal, document.body)
    : null;
}
