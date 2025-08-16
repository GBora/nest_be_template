# Use the official Node.js image as the base image
FROM node:24

# Set the working directory inside the container
WORKDIR /usr/src/app

# Copy package.json and package-lock.json to the working directory
COPY package*.json ./

# Install the application dependencies
RUN npm install

# Install nodemon globally
RUN npm install -g nodemon

# Copy the rest of the application files
COPY . .

# Expose the application port
EXPOSE 3000

# Command to run the application using nodemon
CMD ["nodemon", "--watch", "src", "--exec", "npm", "run", "start:dev"]
