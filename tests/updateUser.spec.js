import { test, expect } from '@playwright/test';

test('Update Post API', async ({ request }) => {

    const response = await request.put(
        'https://jsonplaceholder.typicode.com/posts/1',
        {
            data: {
                id: 1,
                title: 'Updated Post',
                body: 'Updated API Testing',
                userId: 1
            }
        }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.title).toBe('Updated Post');

    console.log(body);
});