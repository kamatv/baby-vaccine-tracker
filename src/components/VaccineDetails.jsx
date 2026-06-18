//component demonstrats API calls: fetch from js file using GET and add using POST api
//it also has React hooks like useState, useEffect
//Data is loaded in carbon table with TableToolbar.. 
// Uses Loading component to show waiting while data is fetched using GET

import { Column, Grid, Loading, Modal, TextArea, TextInput } from "@carbon/react";
import TableComponent from "./shared/TableComponent";
// import { vaccineSchedule } from "../server/data/vaccineSchedule"
import { useEffect, useState } from "react";

export default function VaccineDetails() {
    const [isLoading, setIsloading] = useState(true)
    const [vaccineList, setVaccineList] = useState([])
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        dueMonth: 0,
        notes: ""
    });

    const initialHeaders = [
        { key: "name", header: "Name" },
        { key: "dueMonth", header: "Due Month" },
        { key: "notes", header: "Notes" },
    ];

    function handleRowSelect(row) {
        //todo : pop up to show detailed information about the vaccine
        console.log("row data -> ", row)
    }
    function handleTableAction() {
        // todo add new vaccines in the list. also update the vaccine list in baby record
        console.log("add new vaccines")
        setOpen(true);
    }

    // const processedVaccines = useMemo(() => {
    //     return vaccineList.map(vaccine => {
    //         return {
    //             ...vaccine,
    //             dueMonth: vaccine.dueMonth + " months"
    //         };
    //     });
    // }, [vaccineList]);

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        // const formvalue = id === 'dueMonth' ? `${value} months` : value;
        setFormData((prev) => ({ ...prev, [id]: value }));
    };

    const clearForm = () => {
        setFormData({ name: "", dueMonth: "", notes: "" });
    }

    const handleSave = () => {
        setVaccineList(prev => [
            ...prev,
            {
                ...formData,
                id: prev.length + 1,
            }
        ]);
        fetch('/api/addVaccine', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        }).then((res) => {
            if (res.ok) {
                console.log("New vaccine details added successfully.")
            } else {
                console.log("ERROR: Unable to add New vaccine details.")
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

        const getVaccineData = async () => {
            setIsloading(true);
            //fetch() with aync and await
            try {
                const res = await fetch('/api/vaccineSchedule');
                if (res.ok) {
                    const vaccineData = await res.json()
                    setVaccineList(vaccineData)
                } else {
                    console.log("error in fetching the vaccine schedule information")
                }
            } catch (error) {
                console.log("error occured : ", error)
            }

            setIsloading(false);
        }
        getVaccineData()

        //destructor called for clean-up and subscriptions if added
        return () => {
            console.log("clean up called .... ")
        }
    }, [])

    return (<>
        <h4>List of baby vaccines</h4>
        <Grid style={{ padding: "1rem" }}>
            <Column xlg={16} max={16} lg={16} md={8} sm={4}>

                {
                    isLoading ? <Loading
                        active={isLoading}
                        className="some-class"
                        description="Loading"
                    />
                        : <TableComponent
                            rows={vaccineList.sort((a, b) => a.dueMonth - b.dueMonth).map(vaccine => ({
                                ...vaccine,
                                dueMonth: `${vaccine.dueMonth} months`
                            }))}
                            toolbarAction="Add Vaccine"
                            headers={initialHeaders}
                            onRowClick={(row) => handleRowSelect(row)}
                            hasTableAction
                            onToolbarAction={() => handleTableAction()} />
                }
            </Column>
        </Grid>

        {
            open && <Modal
                open={open}
                modalHeading="Add new vaccine"
                primaryButtonText="Add"
                secondaryButtonText="Cancel"
                onRequestSubmit={handleSave}   // Triggers when primary button is clicked
                onRequestClose={handleClose}   // Triggers when secondary button or "X" is clicked
            >
                <form onSubmit={handleSave}>

                    <Grid style={{ padding: "1rem" }}>
                        <Column xlg={8} max={8} lg={8} md={8} sm={4}>
                            <TextInput
                                id="name"
                                labelText="Vaccine Name"
                                placeholder="Enter vaccine name"
                                type="string"
                                value={formData.name}
                                onChange={handleInputChange}
                                required
                            />
                        </Column>
                    </Grid>

                    <Grid style={{ padding: "1rem" }}>
                        <Column xlg={8} max={8} lg={8} md={8} sm={4}>
                            <TextInput
                                id="dueMonth"
                                labelText="Vaccination due month"
                                placeholder="Enter month (eg. 4.5)"
                                type="number"
                                step="0.1"
                                min={0}
                                max={12}
                                value={formData.dueMonth}
                                onChange={handleInputChange}
                                required
                            />
                        </Column>
                    </Grid>

                    <Grid style={{ padding: "1rem" }}>
                        <Column xlg={8} max={8} lg={8} md={8} sm={4}>

                            <TextArea rows={10}
                                id="notes"
                                labelText="Vaccine notes"
                                placeholder="Enter notes related to vaccine"
                                value={formData.notes}
                                onChange={handleInputChange}
                            />
                        </Column>
                    </Grid>
                </form>
            </Modal >
        }

    </>)
}