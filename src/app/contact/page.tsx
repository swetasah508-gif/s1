import { getContacts } from "@/app/api/contact";
import ContactList from "@/app/_components/ContactList";
import { getSession } from "@/app/_lib/session";

export default async function ContactPage() {
  const user = await getSession();

  if (!user) {
    return (
      <div className="p-6 text-center">
        Please{" "}
        <a href="/login" className="text-blue-600 hover:underline">
          login
        </a>{" "}
        to view contacts
      </div>
    );
  }

  const contacts = await getContacts(user.userId);
console.log("contacts list:",contacts);
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Your Contacts</h1>
        <a
          href="/contact/new"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          Add Contact
        </a>
      </div>

      {contacts.length === 0 ? (
        <div className="text-center text-gray-500 py-8">
          Please{" "}
          <a href="/contact/new" className="text-blue-600 hover:underline">
            Add a contact
          </a>{" "}
          to your contact list
        </div>
      ) : (
        <ContactList contacts={contacts} />
      )}
    </div>
  );
}