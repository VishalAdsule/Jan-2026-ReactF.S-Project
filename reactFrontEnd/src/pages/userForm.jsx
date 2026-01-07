import { Formik, Form, Field, ErrorMessage } from "formik";
import { userSchema } from "../schemas/userSchemas";
import { createUser } from "../services/api"

function UserForm({ onUserAdded }) {
  return (
    <Formik
      initialValues={{ name: "", email: "" }}
      validationSchema={userSchema}
      onSubmit={async (values, { resetForm }) => {
        const res = await createUser(values);
        onUserAdded(res.data);
        resetForm();
      }}
    >
      {() => (
        <Form className="bg-white p-6 rounded shadow-md space-y-4">

          <div>
            <Field
              name="name"
              placeholder="Name"
              className="w-full border p-2 rounded"
            />
            <ErrorMessage
              name="name"
              component="div"
              className="text-red-500 text-sm"
            />
          </div>

          <div>
            <Field
              name="email"
              placeholder="Email"
              className="w-full border p-2 rounded"
            />
            <ErrorMessage
              name="email"
              component="div"
              className="text-red-500 text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
          >
            Submit
          </button>

        </Form>
      )}
    </Formik>
  );
}

export default UserForm;
