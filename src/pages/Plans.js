import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, Button, Grid, Segment, Header } from "semantic-ui-react";

export default function Plans() {
  const navigate = useNavigate();

  return (
    <Segment style={{ maxWidth: "800px", margin: "2em auto" }}>
      <Header as="h2" textAlign="center" style={{ marginBottom: "1.5em" }}>
        Choose Your Plan
      </Header>

      <Grid columns={2} stackable divided>
        {/* Free Plan */}
        <Grid.Column>
          <Card fluid>
            <Card.Content>
              <Card.Header>Free Plan</Card.Header>
              <Card.Meta>$0 / month</Card.Meta>
              <Card.Description>
                ✅ Post questions  
                ✅ Share articles  
                ✅ Access to basic features  
              </Card.Description>
            </Card.Content>
            <Card.Content extra textAlign="center">
              <Button disabled>Current Plan</Button>
            </Card.Content>
          </Card>
        </Grid.Column>

        {/* Premium Plan */}
        <Grid.Column>
          <Card fluid color="blue">
            <Card.Content>
              <Card.Header>Premium Plan</Card.Header>
              <Card.Meta>$10 / month</Card.Meta>
              <Card.Description>
                🚀 Unlock customization & themes  
                📊 Analytics dashboard  
                🛠 Priority support  
                🎨 Advanced controls  
              </Card.Description>
            </Card.Content>
            <Card.Content extra textAlign="center">
              <Button
                primary
                onClick={() => navigate("/payment")}
              >
                Choose Premium
              </Button>
            </Card.Content>
          </Card>
        </Grid.Column>
      </Grid>
    </Segment>
  );
}
