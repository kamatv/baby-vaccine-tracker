//component demonstrats API calls: fetch from json file using GET and update the existing record using PUT.
//it also has React hooks like useState, useEffect and useMemo.
// Data loaded in carbon table component. with click event disabled on certain rows.
import { Column, DatePicker, DatePickerInput, Grid, Modal, TextInput } from "@carbon/react";
import TableComponent from "./shared/TableComponent";

// can directly read from js or json -useful when data isnt changing
// import { babyInformation } from "../server/data/babyRecord";
// import initialBabyInformation from "../server/data/babyInfo.json";
import { useEffect, useMemo, useState } from "react";

export default function ViewVacineRecord() {
    const [babyInformation, setBabyInformation] = useState([]);
    const [open, setOpen] = useState(false);
    const [selectedRow, setSelectedRow] = useState({});
    const [formData, setFormData] = useState({
        weight: "",
        height: "",
        dateAdministered: ""
    });


    const initialHeaders = [
        { key: "name", header: "Name" },
        { key: "dueDate", header: "Due Date" }, // caculated based on babys dob and due month of the vaccine
        { key: "weight", header: "Weight" },
        { key: "height", header: "Height" },
        { key: "dateAdministered", header: "Administered Date" },
        { key: "status", header: "Vaccine Status" } //overdue, upcoming, completed.
    ];

    function handleRowSelect(row) {
        //todo : pop up to updated date of the vaccine and mark as Done
        console.log("row data -> ", row)
        if (row.status !== 'Done') {
            setSelectedRow(row);
            setOpen(true)
        }

    }

    const processedVaccinations = useMemo(() => {
        return babyInformation.vaccinations?.sort((a, b) => a.dueMonth - b.dueMonth).map(vaccine => {

            // Calculate dynamic date using standard JS Date object
            const dueDateObj = new Date(babyInformation.dob);
            const vaxMonths = Math.floor(vaccine.dueMonth);
            const vaxWeek = vaccine.dueMonth - vaxMonths;

            dueDateObj.setMonth(dueDateObj.getMonth() + vaxMonths);
            if (vaxWeek > 0) {
                const daysInCurrentMonth = new Date(
                    dueDateObj.getFullYear(),
                    dueDateObj.getMonth() + 1,
                    0
                ).getDate();

                dueDateObj.setDate(
                    dueDateObj.getDate() + Math.round(daysInCurrentMonth * vaxWeek)
                );
            }

            // dueDateObj.setMonth(dueDateObj.getMonth() + vaccine.dueMonth);

            let vaccineStatus = vaccine.status;
            let isRowDisabled = true //to enable or disable the row -> disabled if vaccine given
            if (vaccine.status !== "Done") {
                if (new Date() > dueDateObj) {
                    vaccineStatus = "Overdue";
                } else {
                    vaccineStatus = "Upcoming";
                }
                isRowDisabled = false;
            }

            return {
                ...vaccine,
                status: vaccineStatus,
                disabled: isRowDisabled,
                weight: vaccine.weight ? vaccine.weight + " kgs" : '-',
                height: vaccine.height ? vaccine.height + " cms" : '-',
                dueDate: dueDateObj.toISOString().split("T")[0] // Format to YYYY-MM-DD
            };
        });
    }, [babyInformation]);

    // Handle standard text inputs
    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    // Handle Carbon DatePicker value changes
    const handleDateChange = (dates) => {
        console.log("dates ", dates)
        if (dates && dates.length > 0) {
            // Formats the selected date object to an ISO string or localized string
            setFormData((prev) => ({
                ...prev,
                dateAdministered: dates[0].toISOString().split("T")[0]
            }));
        }
    };

    const clearForm = () => {
        setFormData({ weight: "", height: "", dateAdministered: "" });
    }

    const handleSave = () => {
        console.log("Data saved!");
        const updatedInfo = {
            status: "Done", // Mark status as Done
            dateAdministered: formData.dateAdministered,
            weight: parseFloat(formData.weight),
            height: parseFloat(formData.height)
        }
        setBabyInformation((prevData) => {
            const updatedVaccinations = prevData.vaccinations.map((vacine) => {
                if (vacine.id === selectedRow.id) {
                    return {
                        ...vacine,
                        ...updatedInfo
                    };
                }
                return vacine; // Crucial: returns unchanged vaccines to maintain list integrity
            });

            return {
                ...prevData,
                vaccinations: updatedVaccinations
            };
        });

        fetch(`/api/updateVaccine/${selectedRow.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updatedInfo)
        }).then((res) => {
            if (res.ok) {
                console.log("Vaccine information updated successfully.")
            } else {
                console.log("ERROR: Unable to update vaccine details.")
            }
        }).catch(err => console.log("API error: ", err))

        clearForm();
        setOpen(false); // Close modal on save
    };

    const handleClose = () => {
        console.log("Modal closed without saving.");
        clearForm();
        setOpen(false); // Close modal
    };

    useEffect(() => {
        const getBabyRecords = async () => {
            try {
                const res = await fetch('/api/babyInfo');
                if (res.ok) {
                    const babyDetails = await res.json()
                    setBabyInformation(babyDetails[0])
                } else {
                    console.log("error in fetching the baby records")
                }
            } catch (error) {
                console.log("error occured : ", error)
            }
        }
        getBabyRecords();
    }, [])

    return (<>
        <h4>Vaccination Records of {babyInformation.name}</h4>
        <Grid style={{ padding: "1rem" }}>
            <Column xlg={16} max={16} lg={16} md={8} sm={4}>
                <TableComponent rows={processedVaccinations} headers={initialHeaders} onRowClick={(row) => handleRowSelect(row)} hasTableAction={false} />
            </Column>
        </Grid>

        {
            open && <Modal
                open={open}
                modalHeading="Update vaccine information"
                primaryButtonText="Update"
                secondaryButtonText="Cancel"
                onRequestSubmit={handleSave}   // Triggers when primary button is clicked
                onRequestClose={handleClose}   // Triggers when secondary button or "X" is clicked
            >
                <Grid style={{ padding: "1rem", textAlign: "left" }}>
                    <Column xlg={16} max={16} lg={16} md={8} sm={4}>
                        {`Name of Vaccine : ${selectedRow.name}`}
                    </Column>
                </Grid>
                <form onSubmit={handleSave}>
                    <Grid style={{ padding: "1rem" }}>
                        <Column xlg={8} max={8} lg={8} md={8} sm={4}>
                            {/* Date Field using Carbon DatePicker */}
                            <DatePicker
                                datePickerType="single"
                                onChange={handleDateChange}
                                maxDate={new Date()} // Prevents selecting future dates
                            >
                                <DatePickerInput
                                    id="dateAdministered"
                                    placeholder="mm/dd/yyyy"
                                    labelText="Actual Date of Vaccination"
                                    size="md"
                                    required
                                />
                            </DatePicker>
                        </Column>
                    </Grid>

                    <Grid style={{ padding: "1rem" }}>
                        <Column xlg={8} max={8} lg={8} md={8} sm={4}>
                            {/* Weight Input Field */}
                            <TextInput
                                id="weight"
                                labelText="Current Weight"
                                placeholder="e.g., 6.5"
                                helperText="Enter weight in kilograms (kg)"
                                type="number"
                                step="0.01"
                                value={formData.weight}
                                onChange={handleInputChange}
                                required
                            />
                        </Column>
                    </Grid>


                    <Grid style={{ padding: "1rem" }}>
                        <Column xlg={8} max={8} lg={8} md={8} sm={4}>
                            {/* Height Input Field */}
                            <TextInput
                                id="height"
                                labelText="Current Height / Length"
                                placeholder="e.g., 62"
                                helperText="Enter height in centimeters (cm)"
                                type="number"
                                step="0.1"
                                value={formData.height}
                                onChange={handleInputChange}
                                required
                            />
                        </Column>
                    </Grid>

                </form>
            </Modal >
        }

    </>)
}