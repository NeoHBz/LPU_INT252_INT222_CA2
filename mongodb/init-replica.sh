#!/bin/bash
# Initialize MongoDB replica set

echo "Waiting for MongoDB to start..."
sleep 10

echo "Initializing replica set..."
mongosh --quiet <<EOF
try {
  rs.status()
  print("Replica set already initialized")
} catch (err) {
  rs.initiate({
    _id: "rs0",
    members: [
      { _id: 0, host: "localhost:27017" }
    ]
  })
  print("Replica set initialized successfully")
}
EOF
