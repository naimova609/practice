import type { RootState } from "@reduxjs/toolkit/query";
import { useDispatch, useSelector } from "react-redux";
import { GetData, delUser, addUser } from "./reducers/api";
import { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Input,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { useFormik } from "formik";
const imgUrl = import.meta.env.VITE_API_URL_IMAGES;

const App = () => {
  const { todos } = useSelector((state: RootState) => state.todos);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(GetData());
  }, []);
  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };
  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
      isCompleted: "",
      images: "",
    },
    onSubmit: (values) => {
      dispatch(addUser({ ...values }));
      setOpen(false);
    },
  });
  return (
    <div style={{ padding: 20 }}>
      <Button variant="outlined" onClick={handleClickOpen}>
        Add
      </Button>
      <br />
      <br />
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">{"Olaaaa"}</DialogTitle>
        <DialogContent>
          <form onSubmit={formik.handleSubmit}>
            <div>
              <label style={{ fontSize: 20 }}>Name</label> <br />
              <br />
              <Input
                name="name"
                onChange={formik.handleChange}
                value={formik.values.name}
              />
            </div>
            <div>
              <label>
                <label style={{ fontSize: 20 }}>Description</label> <br />
                <br />
                <Input
                  name="description"
                  onChange={formik.handleChange}
                  value={formik.values.description}
                />
              </label>
            </div>
            <div>
              <label>
                <label style={{ fontSize: 20 }}>Image</label> <br />
                <br />
                <Input
                  type="file"
                  name="images"
                  onChange={(e) =>
                    formik.setFieldValue("images", e.target.files[0])
                  }
                />
              </label>
            </div>
            <Button type="submit">Submit</Button>
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Disagree</Button>
          <Button onClick={handleClose} autoFocus>
            Agree
          </Button>
        </DialogActions>
      </Dialog>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
          <TableHead>
            <TableRow>
              <TableCell>Id</TableCell>
              <TableCell align="right">Name</TableCell>
              <TableCell align="right">Description</TableCell>
              <TableCell align="right">Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {todos?.map((e) => (
              <TableRow
                key={e.id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row"></TableCell>
                <TableCell
                  component="th"
                  scope="row"
                  sx={{ display: "flex", gap: 2, alignItems: "center" }}
                >
                  {e?.images?.map((e) => (
                    <div key={e.id}>
                      <img
                        src={`${imgUrl}${e.imageName}`}
                        alt=""
                        style={{ width: 40, height: 40, borderRadius: 100 }}
                      />
                    </div>
                  ))}
                  {e.name}
                </TableCell>
                <TableCell align="right">{e.description}</TableCell>
                <TableCell align="right">
                  {e.completed ? "Active" : "Inactive"}
                </TableCell>
                <TableCell align="right">
                  <Button onClick={() => dispatch(delUser(e.id))}>
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default App;
