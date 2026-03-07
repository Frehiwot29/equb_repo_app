import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function AddEkubMember() {
  let navigate = useNavigate();
  const [newEkubUser, setNewEkubUser] = useState({
    fullName: "",
    monthlyPay: "",
  });

  const { fullName, monthlyPay } = newEkubUser;

  const onInputChange = (e) => {
    setNewEkubUser({ ...newEkubUser, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    let result = await axios.post("http://localhost:8080/ekubuser", newEkubUser);
    console.log(result.data)
    navigate("/");
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-6 offset-md-3 border rounded p-4 mt-2 shadow">
          <h2 className="text-center m-4">Add Ekub Member</h2>
          <form onSubmit={(e) => onSubmit(e)}>
            <div className="mb-3">
              <label htmlFor="FullName" className="form-label">
                FillName
              </label>
              <input
                type={"text"}
                className="form-control"
                placeholder="Enter Your FillName"
                name="fullName"
                value={fullName}
                onChange={(e) => onInputChange(e)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="MonthlyPay" className="form-label">
                MonthlyPay
              </label>
              <input
                type={"text"}
                className="form-control"
                placeholder="Enter Your FillName"
                name="monthlyPay"
                value={monthlyPay}
                onChange={(e) => onInputChange(e)}
              />
            </div>
            <button type="submit" className="btn btn-outline-primary">
              submit
            </button>
            <Link type="submit" className="btn btn-outline-danger mx-2" to="/">
              Cancel
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}
