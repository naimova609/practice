import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
const api = import.meta.env.VITE_API_URL;
const apiImages = import.meta.env.VITE_API_URL_IMAGES;

export const GetData = createAsyncThunk("todo/GetData", async () => {
  try {
    const { data } = await axios.get(api);
    return data.data;
  } catch (error) {
    console.log("====================================");
    console.log(error);
    console.log("====================================");
  }
});
export const delUser = createAsyncThunk(
  "todo/delUser",
  async (id: number, { dispatch }) => {
    try {
      const { data } = await axios.delete(`${api}?id=${id}`);
      dispatch(GetData());
    } catch (error) {
      console.log("====================================");
      console.log(error);
      console.log("====================================");
    }
  }
);
export const addUser = createAsyncThunk(
  "todo/addUser",
  async (value: any, { dispatch }) => {
    const formData = new FormData();
    formData.append("name", value.name);
    formData.append("description", value.description);
    formData.append("images", value.images);
    try {
      await axios.post(api, formData);
      isCompleted: false;
      dispatch(GetData());
    } catch (error) {
      console.log("====================================");
      console.log(error);
      console.log("====================================");
    }
  }
);
