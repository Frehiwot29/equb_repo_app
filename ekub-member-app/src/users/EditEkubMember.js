import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link, useParams } from "react-router-dom";

export default function EditEkubMember() {
  let navigate = useNavigate();
  const { id } = useParams();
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
    await axios.put(`http://localhost:8080/ekubuser/${id}`, newEkubUser);
    navigate("/");
  };

  useEffect(() => {
    loadEditEkubMembers();
  }, []);

  const loadEditEkubMembers = async () => {
    const result = await axios.get(`http://localhost:8080/ekubuser/${id}`);
    setNewEkubUser(result.data);
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-6 offset-md-3 border rounded p-4 mt-2 shadow">
          <h2 className="text-center m-4">Edit Ekub Member</h2>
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
