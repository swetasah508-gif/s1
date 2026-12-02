"use client";

import React, { useActionState } from "react";
import { FiTrash2 } from "react-icons/fi";
import { deleteContactAction } from "../actions/contact";
import { ContactType } from "../types/contact";

type DeleteButtonProps = {
  contact?: ContactType;
};

const DeleteButton = ({ contact }: DeleteButtonProps) => {
  const [, formAction] = useActionState(deleteContactAction, undefined);

  return (
    <form action={formAction}>
      <input type="hidden" name="id" value={contact?.id ?? ""} />
      <button
        type="submit"
        className="flex items-center gap-2 px-3 py-1 border border-red-300 rounded-md text-red-500 hover:bg-red-50"
        onClick={(e) => {
          if (!confirm("Are you sure you want to delete this contact?")) {
            e.preventDefault();
          }
        }}
      >
        <FiTrash2 className="text-red-500 text-lg" />
        Delete
      </button>
    </form>
  );
};

export default DeleteButton;