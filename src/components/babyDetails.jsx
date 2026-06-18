//this components shows usage of statis data - read from json/js file and display
import { Column, Grid } from "@carbon/react";
// import { babyInformation } from "../server/data/babyRecord";
import babyInformation from "../server/data/babyInfo.json";

export default function BabyDetails() {
    var information = [{
        key: "gender",
        label: "Gender"
    }, {
        key: "dob",
        label: "Date of Birth"
    }, {
        key: "weight",
        label: "Birth Weight"
    }, {
        key: "height",
        label: "Birth Height"
    }, {
        key: "bloodGroup",
        label: "Blood Group"
    }, {
        key: "pob",
        label: "Place of Birth"
    }, {
        key: "medicalInfo",
        label: "Other Info"
    }
    ]
    return <div>
        <h4>{babyInformation[0].name}</h4>
        {
            information.map(i => <Grid key={i.key} style={{ padding: "1rem" }}>
                <Column xlg={4} max={4} lg={4} md={2} sm={1}>
                    {i.label} :
                </Column>
                <Column xlg={12} max={12} lg={12} md={6} sm={3} style={{ textAlign: "left" }}>
                    {/* @ts-ignore */}
                    {babyInformation[0][i.key]}
                    {
                        i.key === "weight"
                            ? " kg"
                            : (i.key === "height" ? " cms" : "")
                    }
                </Column>
            </Grid>
            )
        }
    </div>
}