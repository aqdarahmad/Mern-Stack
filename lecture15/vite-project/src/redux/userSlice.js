import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const initialState = {
  userInfo: null,
  isLoggedIn: false,
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: "user",
  initialState:{
    name:"Guest",
    univ:"no"
  },
  reducers: {
   setName : (state , action) => {
    state.name = action.payload;
   },
   setUniv : (state , action ) => {
    state.univ = action.payload;
   },

   setUser:(state , action) => {
    state.name = action.payload.name;
    state.univ = action.payload.univ;
   }
,
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.userInfo = action.payload;
      state.isLoggedIn = true;
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.userInfo = null;
      state.isLoggedIn = false;
    },
  },
});

const login = createAsyncThunk("user/login" , async(date)=>{
  
})

export const { setName, setUniv, setUser, loginStart, loginSuccess, loginFailure, logout } =
  userSlice.actions;
export default userSlice.reducer;
