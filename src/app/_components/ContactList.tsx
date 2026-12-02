import Link from "next/link";
import { FiEdit } from "react-icons/fi";
import { ContactType } from "../types/contact";
import DeleteButton from "./DeleteButton";

interface ContactListProps {
  contacts: ContactType[];
}

const ContactList = ({ contacts }: ContactListProps) => {
  return (
    <div className="flex flex-col gap-3">
      {contacts.map((contact) => (
        <div
          key={contact.id}
          className="flex justify-between items-center border p-3 rounded"
        >
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              {contact.name}
            </h2>
            <p className="text-gray-600 text-sm">{contact.email}</p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={`/contact/edit/${contact.id}`}
              className="flex items-center text-blue-600 gap-1 hover:underline"
            >
              <FiEdit className="text-blue-600" />
              Edit
            </Link>
            <DeleteButton contact={contact} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactList;