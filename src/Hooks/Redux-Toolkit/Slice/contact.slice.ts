import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { ContactItem, ContactState } from "../../../Typescript/interface/contact.interface";
import { databases, ID } from "../../../lib/appwrite-config";
import { toast } from "sonner";

const initialState: ContactState = {
  items: [],
  loading: false,
  error: null,
};

const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE;
const COLLECTION_ID = "admin-contact";


//fetch
export const fetchContact = createAsyncThunk(
  "contact/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        COLLECTION_ID
      );
      return response.documents as unknown as ContactItem[];
    } catch (error: any) {
      return rejectWithValue(error.message || "faild to fetch");
    }
  }
);



//add
export const submitContact = createAsyncThunk(
  "contact/submit",
  async (formData: any, { rejectWithValue }) => {
    try {
      const response = await databases.createDocument(
        DATABASE_ID,
        COLLECTION_ID,
        ID.unique(),
        formData
      );

      console.log("response form submit contact", response);

      toast.success("Message Sent successfully!");
      return response;
    } catch (error: any) {
      toast.error(error.message);
      return rejectWithValue(error.message || "Failed to send");
    }
  }
);


const contactSlice = createSlice({
  name: "contact",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchContact.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchContact.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchContact.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      .addCase(submitContact.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(submitContact.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(submitContact.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default contactSlice.reducer;
