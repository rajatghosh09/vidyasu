import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { ID } from "appwrite";
import { databases } from "../../../lib/appwrite-config";
import type { InstructorState } from "../../../Typescript/interface/becomeinstructor.interface";
import { toast } from "sonner";


const initialState: InstructorState = {
    item: [],
    loading: false,
    error: null,
};

const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE;
const COLLECTION_ID = "admin-instructor";


// export const submitInstructor = createAsyncThunk(
//     "instructor/submit",
//     async (formData:any, { getState, rejectWithValue }) => {
//         try {
//             const state: any = getState();
//             const { name, phone, email, password, bio } =
//                 state.instructor;

//            const response = await databases.createDocument(
//                 DATABASE_ID,
//                 COLLECTION_ID,

//                 ID.unique(),
//                {
//                    //    name:fromData.name, phone, email, password, bio
//                    formData
//                }
//             );

//             console.log("response from submit instructor", response);

//             toast.success("Message Sent succesfully!!")
//             return response;
//         } catch (error: any) {
//             toast.error(error.message)
//             return rejectWithValue(error.message || "Faild to sent");
//         }
//     }
// );

//submit

export const submitInstructor = createAsyncThunk(
    "instructor/submit",
    async (formData: any, { rejectWithValue }) => {
        try {
            const response = await databases.createDocument(
                DATABASE_ID,
                COLLECTION_ID,
                ID.unique(),
                formData
            );

            console.log("response form submit instructor", response);
            
            toast.success("Message Sent successfully!");
            return response;
        } catch (error: any) {
            toast.error(error.message);
            return rejectWithValue(error.message || "Failed to send");
        }
    }
);




// const instructorSlice = createSlice({
//     name: "instructor",
//     initialState,
//     reducers: {
//         updateField: (state: any, action) => {
//             state[action.payload.field] = action.payload.value;
//         },
//         resetForm: () => initialState,
//     },
//     extraReducers: (builder) => {
//         builder
//             .addCase(submitInstructor.pending, (state) => {
//                 state.loading = true;
//             })
//             .addCase(submitInstructor.fulfilled, (state) => {
//                 state.loading = false;
//                 return initialState;
//             })
//             .addCase(submitInstructor.rejected, (state, action) => {
//                 state.loading = false;
//                 state.error = action.payload as string;
//             });
//     },
// });

const instructorSlice = createSlice({
  name: "instructor",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(submitInstructor.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(submitInstructor.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(submitInstructor.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});



export default instructorSlice.reducer;