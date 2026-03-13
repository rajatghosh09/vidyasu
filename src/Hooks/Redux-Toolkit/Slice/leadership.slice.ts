import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { bucket, databases, ID } from "../../../lib/appwrite-config";
import { toast } from "sonner";
import type { LeadershipItem, LeadershipState } from "../../../Typescript/interface/leadership.interface";



const initialState: LeadershipState = {
    items: [],
    loading: false,
    error: null,
};

const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE;
const COLLECTION_ID = "admin-leaders";

//  FETCH
export const fetchLeadership = createAsyncThunk(
    "leadership/fetchAll",
    async (_, { rejectWithValue }) => {
        try {
            const response = await databases.listDocuments(
                DATABASE_ID,
                COLLECTION_ID,
            );

            return response.documents as unknown as LeadershipItem[];
        } catch (error: any) {
            return rejectWithValue(error.message || "Faild to fetch");
        }
    },
);



//  ADD
export const addLeadership = createAsyncThunk(
    "leadership/add",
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
                    name: formData.name,
                    department: formData.department,
                    image: imageUrl,
                },
            );

            console.log("response from leaderadd", response);


            toast.success("Leadership added successfully!");
            return response as unknown as LeadershipItem;
        } catch (error: any) {
            toast.error(error.message);
            return rejectWithValue(error.message || "Faild to add");
        }
    },
);


//update
export const updateLeadership = createAsyncThunk(
    "leadership/update",
    async ({ id, data }: { id: string; data: any }, { rejectWithValue }) => {
        try {
            const updatePayload: any = {
                name: data.name,
                department: data.department,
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

            toast.success("Leader updated successfully!");
            return response as unknown as LeadershipItem;
        } catch (error: any) {  
            toast.error(error.message);
            return rejectWithValue(error.message || "Faild to upload");
        }
    },
);


//  DELETE
export const deleteLeadership = createAsyncThunk(
    "leadership/delete",
    async (documentId: string, { rejectWithValue }) => {
        try {
            await databases.deleteDocument(DATABASE_ID, COLLECTION_ID, documentId);

            toast.success("Leader deleted successfully!");
            return documentId;
        } catch (error: any) {
            toast.error(error.message);
            return rejectWithValue(error.message || "Failed to delete");
        }
    },
);




// SLICE
const leadershipSlice = createSlice({
    name: "leadership",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder

            // FETCH
            .addCase(fetchLeadership.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchLeadership.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchLeadership.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

            // ADD
            .addCase(addLeadership.pending, (state) => {
                state.loading = true;
            })
            .addCase(addLeadership.fulfilled, (state, action) => {
                state.loading = false;
                state.items.push(action.payload);
            })
            .addCase(addLeadership.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

            // UPDATE
            .addCase(updateLeadership.pending, (state) => {
                state.loading = true;
            })
            .addCase(updateLeadership.fulfilled, (state, action) => {
                state.loading = false;
                state.items = state.items.map((item) =>
                    item.$id === action.payload.$id ? action.payload : item,
                );
            })
            .addCase(updateLeadership.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })

            //   DELETE
            .addCase(deleteLeadership.pending, (state) => {
                state.loading = true;
            })
            .addCase(deleteLeadership.fulfilled, (state, action) => {
                state.loading = false;
                state.items = state.items.filter((item) => item.$id !== action.payload);
            })
            .addCase(deleteLeadership.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});

export default leadershipSlice.reducer;
