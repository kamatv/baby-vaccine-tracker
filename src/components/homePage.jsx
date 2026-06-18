import { ClickableTile, Column, Grid } from "@carbon/react";
import { Link } from "react-router-dom";

export default function HomePage() {

    return  (     
    <Grid style={{ margin: '7rem 0'  }}>
        <Column lg={5} md={8} sm={4}>
          <ClickableTile
            className='alignCenter'
            as={Link} 
            to="/baby_details" 
            id="clickable-tile-1"
            title="Baby information"
          >
            Baby information
          </ClickableTile>
        </Column>
        <Column lg={5} md={8} sm={4}>
          <ClickableTile
            className='alignCenter'
            as={Link}
            to='/view_baby_vacines'
            id="clickable-tile-2"
            title="view vaccination record"
          >
            View Vaccination Record
          </ClickableTile>
        </Column>
        <Column lg={5} md={8} sm={4}>
          <ClickableTile
            className='alignCenter'
            as={Link}
            to='/update_vacine_list'
            id="clickable-tile-3"
            title="Update Vaccine List"
          >
            Update Vaccine List
          </ClickableTile>
        </Column>
    </Grid>
    )
}