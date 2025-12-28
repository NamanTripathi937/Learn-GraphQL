import express from "express";
import cors from "cors";
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer  } from '@apollo/server/standalone';
import bodyParser from 'body-parser';

async function startServer() {
    // const app = express();
    
    const books = [
        {
            title: 'The Awakening',
            author: 'Kate Chopin',
        },
        {
            title: 'City of Glass',
            author: 'Paul Auster',
        },
    ];

    const typeDefs = `
    type Book {
        title: String
        author: String
    }

    type Query {
        books: [Book]
    }
    `;

    const resolvers = {
        Query: {
            books: () => books,
        },
    };

    const server = new ApolloServer({
        typeDefs,
        resolvers,
    });

    // 1. Start Apollo Server
    // await server.start();

    const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
    });
    console.log(`🚀  Server ready at: ${url}`);
}

startServer();