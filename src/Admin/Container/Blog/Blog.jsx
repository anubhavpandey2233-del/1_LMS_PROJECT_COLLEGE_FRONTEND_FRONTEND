
import React, { useEffect, useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
} from "@mui/material";
import { object, string } from "yup";
import { Form, Formik } from "formik";
import { DataGrid } from "@mui/x-data-grid";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { useDispatch, useSelector } from "react-redux";
import { CheackAuth } from "../../../redux/slice/auth.slice";
import {
  useAddBlogMutation,
  useDeleteBlogMutation,
  useGetBlogQuery,
  useUpdateBlogMutation,
} from "../../../redux/Api/blog.api";
import TextForm from "../../Component/TextForm/TextForm";
import FileUpload from "../../Component/FileUpload/FileUpload";
import TextEditor from "../../Component/RichTextEditor/TextEditor";
import { useGettagQuery } from "../../../redux/Api/tag.api";

function Blog() {
  const [open, setOpen] = useState(false);
  const [updatedata, setUpdateData] = useState({});

  const dispatch = useDispatch();

  const display = () => {
    dispatch(CheackAuth());
  };

  const { data: blog } = useGetBlogQuery();
  const { data: tag } = useGettagQuery();

  const blogData = blog?.data || [];
  const tagData = tag?.data || [];

  const [addData] = useAddBlogMutation();
  const [updateData] = useUpdateBlogMutation();
  const [deleteData] = useDeleteBlogMutation();

  const auth = useSelector((state) => state.auth);

  useEffect(() => {
    display();
  }, []);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setUpdateData({});
  };

  const handledelete = async (id) => {
    await deleteData(id);
  };

  const handleedit = (val) => {
    setUpdateData(val);
    setOpen(true);
  };

  const paginationModel = { page: 0, pageSize: 5 };

  // Get Tag Name
  const getTagName = (tagValue) => {
    if (!tagValue) return "Unknown";

    if (typeof tagValue === "object") {
      return tagValue.tag || tagValue.name || "Unknown";
    }

    const foundTag = tagData.find(
      (item) => String(item._id) === String(tagValue)
    );

    return foundTag?.tag || "Unknown";
  };

  // Get Instructor Name
  const getInstructorName = (instructor) => {
    if (!instructor) return "Unknown";

    if (typeof instructor === "object") {
      return (
        instructor.name ||
        instructor.username ||
        instructor.fullName ||
        instructor.email ||
        "Unknown"
      );
    }

    return "Unknown";
  };

  const columns = [
    {
      field: "tag",
      headerName: "Tag",
      width: 130,
      renderCell: (params) => getTagName(params.row.tag),
    },
    {
      field: "title",
      headerName: "Title",
      width: 180,
    },
    {
      field: "description",
      headerName: "Description",
      width: 200,
    },
    {
      field: "content",
      headerName: "Content",
      width: 200,
      renderCell: (params) => {
        const content = params.row.content || "";
        const plainText = content.replace(/<[^>]*>/g, "");
        return plainText;
      },
    },
    {
      field: "instructor",
      headerName: "Instructor",
      width: 150,
      renderCell: (params) =>
        getInstructorName(params.row.instructor),
    },
    {
      field: "content_file",
      headerName: "File",
      width: 150,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          {params?.row?.content_file?.map((v, index) => (
            <img
              key={v._id || v.url || index}
              src={v.url}
              alt="Blog"
              width="80px"
              height="50px"
              style={{ objectFit: "cover" }}
            />
          ))}
        </Stack>
      ),
    },
    {
      field: "action",
      headerName: "Action",
      width: 150,
      sortable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <IconButton onClick={() => handledelete(params.row._id)}>
            <DeleteIcon style={{ color: "red" }} />
          </IconButton>

          <IconButton onClick={() => handleedit(params.row)}>
            <EditIcon style={{ color: "orange" }} />
          </IconButton>
        </Stack>
      ),
    },
  ];

  const BlogSchema = object({
    title: string().required("Title field is required"),
  });

  const handlesubmit = async (val) => {
    const formData = new FormData();

    formData.append(
      "tag",
      typeof val.tag === "object" ? val.tag?._id : val.tag
    );
    formData.append("title", val.title);
    formData.append("description", val.description);
    formData.append("content", val.content);

    (val.content_file || []).forEach((v) => {
      if (v instanceof File) {
        formData.append("content_file", v);
      } else if (v?.url) {
        formData.append("content_file", v.url);
      }
    });

    formData.append("instructor", auth?.user?.data?._id);

    if (Object.keys(updatedata).length > 0) {
      formData.append("_id", updatedata._id);
      await updateData(formData);
    } else {
      await addData(formData);
    }

    setUpdateData({});
    setOpen(false);
  };

  const DropData = [
    { value: "", label: "--Select Tag--" },
    ...tagData.map((v) => ({
      value: v._id,
      label: v.tag,
    })),
  ];

  return (
    <>
      <h1>Blog</h1>

      <Button variant="outlined" onClick={handleClickOpen}>
        Add Blog
      </Button>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>
          {Object.keys(updatedata).length > 0 ? "Edit Blog" : "Add Blog"}
        </DialogTitle>

        <DialogContent>
          <Formik
            initialValues={
              Object.keys(updatedata).length > 0
                ? {
                    ...updatedata,
                    tag:
                      typeof updatedata.tag === "object"
                        ? updatedata.tag?._id || ""
                        : updatedata.tag || "",
                  }
                : {
                    tag: "",
                    title: "",
                    description: "",
                    date: "",
                    instructor: null,
                    content: "",
                    content_file: [],
                  }
            }
            enableReinitialize
            validationSchema={BlogSchema}
            onSubmit={(values, { resetForm }) => {
              handlesubmit(values);
              resetForm();
            }}
          >
            <Form id="subscription-form">
              <TextForm
                name="tag"
                id="tag"
                select
                label="Select Tag"
                style={{ margin: "0", padding: "0" }}
                slotProps={{
                  select: {
                    native: true,
                  },
                }}
                data={DropData}
              />

              <TextForm name="title" id="title" label="Title" />

              <TextForm
                name="description"
                id="description"
                label="Description"
                multiline
                rows={5}
              />

              <TextEditor name="content" id="content" label="content" />

              <FileUpload name="content_file" />
            </Form>
          </Formik>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="submit" form="subscription-form">
            Submit
          </Button>
        </DialogActions>
      </Dialog>

      <br />
      <br />

      <DataGrid
        rows={blogData}
        columns={columns}
        initialState={{
          pagination: { paginationModel },
        }}
        pageSizeOptions={[5, 10]}
        checkboxSelection
        sx={{ border: 0 }}
        getRowId={(row) => row._id}
      />
    </>
  );
}

export default Blog;
