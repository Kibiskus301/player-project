// src/players.js
const players = [
  {
    name: "Lionel Messi",
    team: "Inter Miami",
    nationality: "Argentina",
    jerseyNumber: 10,
    age: 36,
    image: "https://via.placeholder.com/150x150.png?text=Messi"
  },
  {
    name: "Cristiano Ronaldo",
    team: "Al Nassr",
    nationality: "Portugal",
    jerseyNumber: 7,
    age: 38,
    image: "https://via.placeholder.com/150x150.png?text=Ronaldo"
  },
  {
    name: "Kylian Mbappé",
    team: "Paris Saint-Germain",
    nationality: "France",
    jerseyNumber: 7,
    age: 25,
    image: "https://via.placeholder.com/150x150.png?text=Mbappe"
  },
  {
    name: "Erling Haaland",
    team: "Manchester City",
    nationality: "Norway",
    jerseyNumber: 9,
    age: 23,
    image: "https://via.placeholder.com/150x150.png?text=Haaland"
  }
];
export default players;

// src/Player.js
import React from "react";
import { Card } from "react-bootstrap";

function Player({ name, team, nationality, jerseyNumber, age, image }) {
  const cardStyle = {
    width: "18rem",
    margin: "15px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)"
  };

  return (
    <Card style={cardStyle}>
      <Card.Img variant="top" src={image} alt={name} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text><strong>Team:</strong> {team}</Card.Text>
        <Card.Text><strong>Nationality:</strong> {nationality}</Card.Text>
        <Card.Text><strong>Jersey Number:</strong> {jerseyNumber}</Card.Text>
        <Card.Text><strong>Age:</strong> {age}</Card.Text>
      </Card.Body>
    </Card>
  );
}

Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  image: "https://via.placeholder.com/150x150.png?text=No+Image"
};

export default Player;

// src/PlayersList.js
import React from "react";
import Player from "./Player";
import players from "./players";
import { Container, Row } f
