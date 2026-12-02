import axios from "axios";
import { ContactType } from "../_types/contact";

const BASE_URL = "http://localhost:3001/contacts";

export const getContacts = async (userId?: string) => {
  const res = await axios.get(`${BASE_URL}${userId ? `?userId=${userId}` : ""}`);
  return res.data;
};

export const getContactById = async (id: string) => {
  const res = await axios.get(`${BASE_URL}/${id}`);
  return res.data;
};

export const createContact = async (contact: ContactType) => {
  const res = await axios.post(BASE_URL, contact);
  return res.data;
};

export const updateContact = async (id: string, contact: ContactType) => {
  const res = await axios.put(`${BASE_URL}/${id}`, contact);
  return res.data;
};

export const deleteContact = async (id: string) => {
  const res = await axios.delete(`${BASE_URL}/${id}`);
  return res.data;
};