import { useState, useEffect } from "react";
import axios from "axios";
import {
    CButton,
    CFormSelect,
    CTable,
    CTableHead,
    CTableBody,
    CTableRow,
    CTableHeaderCell,
    CTableDataCell,
    CContainer,
    CRow,
    CCol
} from "@coreui/react";
import '@coreui/coreui/dist/css/coreui.min.css'

function Report() {

    const [data, setData] = useState([]);
    const [department, setDepartment] = useState("");
    const report_api = "http://localhost:5000/api/reports"

    const fetchReport = async (dept = "") => {

        try {
            const res = await axios.get(report_api, {
                params: { department: dept }
            });
            setData(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchReport("");
    }, []);

    const handleDepartmentChange = (e) => {
        const value = e.target.value;
        setDepartment(value);
        fetchReport(value);
    };

    return (

        <CContainer style={{ marginTop: "60px" }}>
            <CRow className="mb-3">
                <CRow className="mb-4">
                    <CCol className="mb-4">
                        <h2 className="fw-bold text-primary text-center">
                            Employee Details
                        </h2>
                    </CCol>
                </CRow>

                <CCol md={4}>
                    <CFormSelect value={department} onChange={handleDepartmentChange}>
                        <option value="">All Departments</option>
                        <option value="1">Sales</option>
                        <option value="2">Marketing</option>
                        <option value="3">HR</option>
                        <option value="4">IT</option>
                    </CFormSelect>
                </CCol>

                <CCol md={4}>
                    <CButton color="primary" onClick={() => fetchReport(department)}>
                        Generate Report
                    </CButton>
                </CCol>

            </CRow>

            <CRow>
                <CCol>
                    <CTable striped hover responsive>

                        <CTableHead>
                            <CTableRow>
                                <CTableHeaderCell>Employee</CTableHeaderCell>
                                <CTableHeaderCell>Department</CTableHeaderCell>
                                <CTableHeaderCell>Total Attendance</CTableHeaderCell>
                                <CTableHeaderCell>Total Sales</CTableHeaderCell>
                                <CTableHeaderCell>Performance</CTableHeaderCell>
                            </CTableRow>
                        </CTableHead>

                        <CTableBody>

                            {data.map((item, index) => (
                                <CTableRow key={index}>
                                    <CTableDataCell>{item.name}</CTableDataCell>
                                    <CTableDataCell>{item.department}</CTableDataCell>
                                    <CTableDataCell>{item.total_attendance}</CTableDataCell>
                                    <CTableDataCell>{item.total_sales}</CTableDataCell>
                                    <CTableDataCell>{item.avg_performance}</CTableDataCell>
                                </CTableRow>
                            ))}

                        </CTableBody>

                    </CTable>
                </CCol>
            </CRow>

            <a href="http://localhost:5000/api/export">Export CSV</a>

        </CContainer>

    )

}

export default Report;