import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { bucket, databases, ID } from "../../../lib/appwrite-config";
import { toast } from "sonner";
import type {CourseItem,CourseState,} from "../../../Typescript/interface/courses.interface";

const initialState: CourseState = {
  items: [],
  loading: false,
  error: null,
};

const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE;
const COLLECTION_ID = "admin-course";

//  FETCH
export const fetchCourse = createAsyncThunk(
  "course/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        COLLECTION_ID,
      );

      return response.documents as unknown as CourseItem[];
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  },
);

//  ADD
export const addCourse = createAsyncThunk(
  "course/add",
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
          coursename: formData.coursename,
          title: formData.title,
          price: formData.price,
          image: imageUrl,
        },
      );

      toast.success("Course added successfully!");
      return response as unknown as CourseItem;
    } catch (error: any) {
      toast.error(error.message);
      return rejectWithValue(error.message);
    }
  },
);

//  UPDATE
export const updateCourse = createAsyncThunk(
  "course/update",
  async ({ id, data }: { id: string; data: any }, { rejectWithValue }) => {
    try {
      const updatePayload: any = {
        coursename: data.coursename,
        title: data.title,
        price: data.price,
      };

      // Only update image if new image exists
      if (data.image) {
        updatePayload.image = data.image;
      }

      const response = await databases.updateDocument(
        DATABASE_ID,
        COLLECTION_ID,
        id,
        updatePayload,
      );

      toast.success("Course updated successfully!");
      return response as unknown as CourseItem;
    } catch (error: any) {
      toast.error(error.message);
      return rejectWithValue(error.message);
    }
  },
);

//  DELETE
export const deleteCourse = createAsyncThunk(
  "course/delete",
  async (documentId: string, { rejectWithValue }) => {
    try {
      await databases.deleteDocument(DATABASE_ID, COLLECTION_ID, documentId);

      toast.success("Course deleted successfully!");
      return documentId;
    } catch (error: any) {
      toast.error(error.message);
      return rejectWithValue(error.message);
    }
  },
);

// SLICE
const courseSlice = createSlice({
  name: "course",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

      // FETCH
      .addCase(fetchCourse.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCourse.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // ADD
      .addCase(addCourse.pending, (state) => {
        state.loading = true;
      })
      .addCase(addCourse.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(addCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // UPDATE
      .addCase(updateCourse.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateCourse.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.map((item) =>
          item.$id === action.payload.$id ? action.payload : item,
        );
      })
      .addCase(updateCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // DELETE
      .addCase(deleteCourse.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteCourse.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter((item) => item.$id !== action.payload);
      })
      .addCase(deleteCourse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default courseSlice.reducer;
