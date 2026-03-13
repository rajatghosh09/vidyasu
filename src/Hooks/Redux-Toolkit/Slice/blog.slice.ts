import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { bucket, databases, ID } from "../../../lib/appwrite-config";
import { toast } from "sonner";
import type { BlogItem, BlogState } from "../../../Typescript/interface/blog.interface";


const initialState: BlogState = {
  items: [],
  loading: false,
  error: null,
};

const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE;
const COLLECTION_ID = "admin-blog";

//  FETCH
export const fetchBlog = createAsyncThunk(
  "blog/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        COLLECTION_ID,
      );

      return response.documents as unknown as BlogItem[];
    } catch (error: any) {
      return rejectWithValue(error.message || "Faild to fetch");
    }
  },
);

//  ADD
export const addBlog = createAsyncThunk(
  "blog/add",
  async (formData: any, { rejectWithValue }) => {
    try {
      let imageUrl = "";

      // Upload image
      if (formData.image && formData.image.length > 0) {
        const file = await bucket.createFile(
          import.meta.env.VITE_APPWRITE_BUCKET as string,
          ID.unique(),
          formData.image[0],
        );

        imageUrl = bucket.getFileView(
          import.meta.env.VITE_APPWRITE_BUCKET as string,
          file.$id,
        );
      }

      const response = await databases.createDocument(
        DATABASE_ID,
        COLLECTION_ID,

        ID.unique(),
        {
          title: formData.title,
          description: formData.description,
          image: imageUrl,
        },
      );

      console.log("response from addblog", response);
      

      toast.success("Blog added successfully!");
      return response as unknown as BlogItem;
    } catch (error: any) {
      toast.error(error.message);
      return rejectWithValue(error.message || "Faild to add");
    }
  },
);

//update
export const updateBlog = createAsyncThunk(
  "blog/update",
  async ({ id, data }: { id: string; data: any }, { rejectWithValue }) => {
    try {
      const updatePayload: any = {
        title: data.title,
        description: data.description,
      };

      // Only update image if new image exists
      // if (data.image) {
      //   updatePayload.image = data.image;
      // }

      const response = await databases.updateDocument(
        DATABASE_ID,
        COLLECTION_ID,
        id,
        updatePayload,
      );

      toast.success("Blog updated successfully!");
      return response as unknown as BlogItem;
    } catch (error: any) {
      toast.error(error.message);
      return rejectWithValue(error.message || "Faild to upload");
    }
  },
);


//  DELETE
export const deleteBlog = createAsyncThunk(
  "blog/delete",
  async (documentId: string, { rejectWithValue }) => {
    try {
      await databases.deleteDocument(DATABASE_ID, COLLECTION_ID, documentId);

      toast.success("blog deleted successfully!");
      return documentId;
    } catch (error: any) {
      toast.error(error.message);
      return rejectWithValue(error.message || "Failed to delete");
    }
  },
);



// SLICE
const blogSlice = createSlice({
  name: "blog",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

      // FETCH
      .addCase(fetchBlog.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBlog.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchBlog.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // ADD
      .addCase(addBlog.pending, (state) => {
        state.loading = true;
      })
      .addCase(addBlog.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(addBlog.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // UPDATE
      .addCase(updateBlog.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateBlog.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.map((item) =>
          item.$id === action.payload.$id ? action.payload : item,
        );
      })
      .addCase(updateBlog.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // DELETE
      .addCase(deleteBlog.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteBlog.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter((item) => item.$id !== action.payload);
      })
      .addCase(deleteBlog.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default blogSlice.reducer;