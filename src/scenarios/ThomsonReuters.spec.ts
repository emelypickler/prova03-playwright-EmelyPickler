import { test } from '@playwright/test';
import { join } from 'path';
import { TheConfig } from 'sicolo';
import ThomsonReutersPage from '../support/pages/ThomsonReutersPage';

test.describe('Formulário de contato - Thomson Reuters', () => {
  const CONFIG = join(__dirname, '../support/fixtures/config.yml');
  let thomsonReutersPage: ThomsonReutersPage;

  const BASE_URL = TheConfig.fromFile(CONFIG)
    .andPath('application.thomsonReuters')
    .retrieveData();

  test.beforeEach(async ({ page }) => {
    thomsonReutersPage = new ThomsonReutersPage(page);
    await page.goto(BASE_URL);
  });

   test('Validar envio do formulário de contato', async () => {
    await thomsonReutersPage.preencherCamposValidos();
    await thomsonReutersPage.enviarFormulario();
    await thomsonReutersPage.validarMensagemSucesso();
  });

test('Validar envio do formulário de contato vazio', async () => {
    await thomsonReutersPage.clickCookie();
    await thomsonReutersPage.enviarFormulario();
    await thomsonReutersPage.validarMensagensDeErro();
  }); 

test('Validar home page', async () => {
    await thomsonReutersPage.clickHomePage();
    await thomsonReutersPage.validarBanner();
  });
});
