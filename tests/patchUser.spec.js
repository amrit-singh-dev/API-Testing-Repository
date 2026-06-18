import { test, expect } from '@playwright/test';

test('Patch Post API', async ({ request }) => {

    const response = await request.patch(
        'https://jsonplaceholder.typicode.com/posts/1',
        {
            data: {
                title: 'Patched Post'
            }
        }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.title).toBe('Patched Post');

    console.log(body);
});