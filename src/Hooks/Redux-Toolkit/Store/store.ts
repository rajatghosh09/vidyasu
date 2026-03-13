import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../Slice/auth.slice"
import courseReducer from "../Slice/courses.slice"
import blogReducer from "../Slice/blog.slice"
import leadershipReducer from "../Slice/leadership.slice"
import instructoeReducer from "../Slice/becomeinstructor.slice"
import contactReducer from "../Slice/contact.slice"




export const store  = configureStore({
    reducer:{
        auth: authReducer,
        course: courseReducer,
        blog: blogReducer,
        leadership: leadershipReducer,
        instructor: instructoeReducer,
        contact: contactReducer,
    }
})