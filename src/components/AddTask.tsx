import React, { useState } from "react";
import AddModal from "./AddModal";

interface AddTaskButtonProps {
  className?: string;
}

const AddTask: React.FC<AddTaskButtonProps> = ({ className }) => {
  const [openModal, setOpenModal] = useState<boolean>(false);
  const handleOpenModal = () => {
    setOpenModal(true);
  };
  return (
    <div className={className}>
      <button
        onClick={handleOpenModal}
        className="button-primary rounded-lg  font-semibold py-3.5 px-4  shadow-md w-full  "
      >
        Add Task
      </button>
      <AddModal open={openModal} onClose={() => setOpenModal(false)} />
    </div>
  );
};

export default AddTask;
