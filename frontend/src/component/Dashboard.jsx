import { Link } from "react-router-dom";
import {
    CContainer,
    CRow,
    CCol,
    CCard,
    CCardBody,
    CCardTitle,
    CButton
} from "@coreui/react";

import '@coreui/coreui/dist/css/coreui.min.css'
import "./Dashboard.css"

function Dashboard() {

    return (

        <div className="dashboard-wrapper">
            <CContainer className="justify-content-start containers">
                <CRow>
                    <CCol>
                        <h1 className="dashboard-title">
                            MIS Dashboard
                        </h1>
                        <CRow>
                            <CCol md={4}>
                                <CCard className="shadow dashboard-card">
                                    <CCardBody>
                                        <CCardTitle className="dashboard-card-title">
                                            Reports
                                        </CCardTitle>
                                        <p>
                                            Generate dynamic MIS reports using filters.
                                        </p>
                                        <Link to="/report">
                                            <CButton color="primary">
                                                Open Reports
                                            </CButton>
                                        </Link>
                                    </CCardBody>
                                </CCard>
                            </CCol>
                        </CRow>
                    </CCol>
                </CRow>

            </CContainer>

        </div>

    );
}

export default Dashboard;