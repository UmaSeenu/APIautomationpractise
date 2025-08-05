const request = require('supertest');
const postPayload = require('../payloads/post.json');
//import request from 'supertest';

require('dotenv').config();

console.log(postPayload);
 const baseurl=process.env.BASE_URL || 'http://localhost:3000';
describe('GET /brands', () => {
   
    it.skip('should return a list of brands', async () => {
        console.log(baseurl);
        try{
        const response = await request(baseurl)
        .get('/api/test/brands')
       

        console.log(response.body);
        console.log(response.status);
      expect(response.status).toBe(200);
        }
        catch (error) {
            console.error('Error:', error);
    
      
        }
        });

        it("post to create posts", async () => {
            const response = await request('https://jsonplaceholder.typicode.com')
            .post('/posts')
            .send({
        "title" : "My favorite animes",
        "body": "Naruto, One Piece, Death Note, Hunter X Hunter",
        "userId": 1
      });
    
            console.log(response.body);
            console.log(response.status);
            expect(response.status).toBe(201);
        });

         it("post using payload from external file to create posts", async () => {
            const response = await request('https://jsonplaceholder.typicode.com')
            .post('/posts')
            .send(postPayload);
    
            console.log(response.body);
            console.log(response.status);
            expect(response.status).toBe(201);
        });



    });


    
   
    