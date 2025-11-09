import React, { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";
import { editTodo } from "../store/todoSlice";
import { useTaskDispatch } from "../hooks/reduxHooks";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

export interface TaskEdit {
  id: number;
  title: string;
  description?: string | undefined;
  dueDate?: string | null;
}

type EditModalProps = {
  open: boolean;
  onClose: () => void;
  initialTitle?: string;
  initialDescription?: string;
  initialDueDate?: string | "";
  id: number;

};

export default function EditModal({
  open,
  onClose,
  initialTitle = "",
  initialDescription = "",
  initialDueDate = "",
  id,
}: EditModalProps) {
  const titleRef = useRef<HTMLInputElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  const [title, setTitle] = useState(initialTitle);
  const [description, setDescription] = useState(initialDescription);
  const [dueDate, setDueDate] = useState<string | "">(initialDueDate);
  const [errors, setErrors] = useState<{ title?: string }>({});
  const MySwal = withReactContent(Swal);

  const dispatch = useTaskDispatch();

  useEffect(() => {
    if (open) {
      setTitle(initialTitle);
      setDescription(initialDescription);
      setDueDate(initialDueDate);
      setErrors({});
      requestAnimationFrame(() => titleRef.current?.focus());
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open, initialTitle,initialDescription, initialDueDate]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!open) return;
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  function onEdit(task: TaskEdit) {
    dispatch(editTodo(task));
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
    const task: TaskEdit = {
      id: id,
      title: title.trim(),
      description: description.trim() || undefined,
      dueDate: dueDate ? dueDate : null,
    };
    onEdit(task);
    MySwal.fire("Success!", "Your task has been edited.", "success");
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
      aria-label="Edit task"
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: 16,
      }}
    >
      <div
        onMouseDown={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 600,
          background: "#fff",
          borderRadius: 8,
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          padding: 20,
        }}
      >
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 8,
          }}
        >
          <h2 style={{ margin: 0, fontSize: 18 }}>Edit Task</h2>
          <button
            aria-label="Close"
            onClick={onClose}
            style={{
              background: "transparent",
              border: "none",
              fontSize: 20,
              cursor: "pointer",
              lineHeight: 1,
            }}
            type="button"
          >
            ×
          </button>
        </header>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 12 }}>
            <label style={{ display: "block", fontSize: 13, marginBottom: 6 }}>
              Title <span style={{ color: "red" }}>*</span>
            </label>
            <input
              ref={titleRef}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Task title"
              aria-invalid={!!errors.title}
              aria-describedby={errors.title ? "title-error" : undefined}
              style={{
                width: "100%",
                padding: "8px 10px",
                borderRadius: 4,
                border: "1px solid #ccc",
                fontSize: 14,
              }}
            />
            {errors.title ? (
              <div
                id="title-error"
                role="alert"
                style={{ color: "crimson", marginTop: 6, fontSize: 13 }}
              >
                {errors.title}
              </div>
            ) : null}
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ display: "block", fontSize: 13, marginBottom: 6 }}>
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional details"
              rows={3}
              style={{
                width: "100%",
                padding: "8px 10px",
                borderRadius: 4,
                border: "1px solid #ccc",
                fontSize: 14,
                resize: "vertical",
              }}
            />
          </div>

          <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
            <div style={{ flex: 1 }}>
              <label
                style={{ display: "block", fontSize: 13, marginBottom: 6 }}
              >
                Due date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                style={{
                  width: "100%",
                  padding: "8px 10px",
                  borderRadius: 4,
                  border: "1px solid #ccc",
                  fontSize: 14,
                }}
              />
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: 8 }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: "8px 12px",
                borderRadius: 6,
                border: "1px solid #ccc",
                background: "#fff",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              style={{
                padding: "8px 14px",
                borderRadius: 6,
                border: "none",
                background: "#0078d4",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Edit Task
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
