import {test,expect} from '@playwright/test'

test('Camera permissoion allowed', async({page,context})=>{
    await context.grantPermissions(
        ['camera'],
        {
            origin: 'https://browser.camera'
        }
    )

    await page.goto('https://browser.camera/camera-permission-test');

    await page.getByRole('button',{
        name: /Test camera access/i
    }).click()

    await expect(page.getByText(/Allowed|Camera access/i)).toBeVisible();

})