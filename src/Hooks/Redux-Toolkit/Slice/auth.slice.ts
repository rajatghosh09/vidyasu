import { ID, Query } from "appwrite";
import { account, tablesDB } from "../../../lib/appwrite-config";
import type { AuthState, signupForm } from "../../../Typescript/interface/auth.interface";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";
import { toast } from "sonner";


const role = Cookies.get("role") ?? null;
const token = Cookies.get("token") ?? null;
const userDetails = Cookies.get("userDetails");
const user = userDetails ? JSON.parse(userDetails) : null


const initialState: AuthState = {
  loading: false,
  error: null,
  token: Boolean(token),
  role: role,
  user: user
};


export const signup = createAsyncThunk<
  any,
  signupForm,
  { rejectValue: string }
>("auth/signup", async (data, { rejectWithValue}) => {
  try {
    console.log("data from auth signup", data);
    const accountresonse = await account.create(
      ID.unique(),
      data.email,
      data.password,
      data.firstname,
    );
    console.log("acc created", accountresonse);
    const response = await tablesDB.createRow({
      databaseId: import.meta.env.VITE_APPWRITE_DATABASE as string,
      tableId: "signup",
      rowId: ID.unique(),
      data: {
        firstname: data.firstname,
        lastname: data.lastname,
        email: data.email,
        password: data.password,
        role: "user",
      },
    });
    console.log("response from account data store", response);
    return {
      status: true,
      message: "Signup succesfully",
      data: response,
    };
  } catch (error: any) {
    console.log("signup error", error);
    return rejectWithValue(error?.message || "falied to signup")
  }
});



export const login = createAsyncThunk<
  any,
  { email: string; password: string },
  { rejectValue: string }
>("auth/login", async (data, { rejectWithValue }) => {
  try {
    // console.log("data from authlogin", data);

    try { await account.deleteSession("current"); } catch { }

    const userList = await tablesDB.listRows(
      import.meta.env.VITE_APPWRITE_DATABASE as string,
      "signup",
      [Query.equal("email", data.email)],
    );

    // if (userList?.rows?.length === 0) {
    //   return rejectWithValue("User not found");
    // }

    if (userList.total > 0) {
      const response = await account.createEmailPasswordSession(
        data.email,
        data.password,
      );
      const user = userList?.rows?.[0];
      console.log("user list in slice", user);

      console.log("response from login thunk", response);

      return {
        status: true,
        message: "Login successfully",
        data: response,
        user: user,
      };
    } else {
      toast.error("User not exists!!");
    }
  } catch (error: any) {
    console.log("login error", error);
    return rejectWithValue(error?.message || "Invalid email or password");
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.role = null;
      state.token = false;
      Cookies.remove("role");
      Cookies.remove("token");
      // Cookies.remove("userDetails");
      localStorage.removeItem("userDetails");
      account.deleteSession("current");
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(signup.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(signup.fulfilled, (state, action) => {
        console.log("action from auth slice", action.payload);
        state.loading = false;
        state.token = true;
        state.role = action.payload.role || "user";
      })
      .addCase(signup.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
    //login
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.token = true;
        console.log("action in login fullfill", action.payload);

        state.role = action.payload.user.role;
        state.user = action.payload.user

        // if (action.payload?.role) {
        //   Cookies.set("role", action.payload.role, { expires: 7 });
        // }
        
        Cookies.set("token", "true", { expires: 7 })
        Cookies.set("role", action.payload.user.role, { expires: 7 });
        // Cookies.set("userDetails", JSON.stringify(action.payload.user), { expires: 7 });
        localStorage.setItem("userDetails", JSON.stringify(action.payload));
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
      });
  },
});

export const  {logout} = authSlice.actions
export default authSlice.reducer;
