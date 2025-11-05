import { Page, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import ThomsonReutersElements from '../elements/ThomsonReutersElements';
import BasePage from './BasePage';

export default class ThomsonReutersPage extends BasePage {
  readonly thomsonReutersElements: ThomsonReutersElements;

  constructor(readonly page: Page) {
    super(page);
    this.page = page;
    this.thomsonReutersElements = new ThomsonReutersElements(page);
  }

  // ---------------------- FORMULÁRIO VÁLIDO ----------------------
  async preencherCamposValidos(): Promise<void> {
    const botaoCookies = this.page.locator('#onetrust-accept-btn-handler');
    if (await botaoCookies.isVisible()) {
      await botaoCookies.click();
    }

    await this.thomsonReutersElements.getCampoNome().fill(faker.person.firstName());
    await this.thomsonReutersElements.getCampoSobrenome().fill(faker.person.lastName());
    await this.thomsonReutersElements.getCampoEmail().fill(faker.internet.email());
    await this.thomsonReutersElements.getCampoEmpresa().fill(faker.company.name());
    await this.thomsonReutersElements.getCampoCargo().selectOption({ label: 'Advogado' });
    await this.thomsonReutersElements.getCampoTelefone().fill('11987654321');
    await this.thomsonReutersElements
      .getCampoTipoSolucao()
      .selectOption({ label: 'Soluções fiscais para departamentos corporativos' });
    await this.thomsonReutersElements.getCheckPoliticaPrivacidade().click();
  }

  async enviarFormulario(): Promise<void> {
    await this.thomsonReutersElements.getBotaoEnviar().click();
  }

  async validarMensagemSucesso(): Promise<void> {
    await expect(this.thomsonReutersElements.getMensagemSucesso()).toBeVisible();
    await expect(this.thomsonReutersElements.getMensagemSucesso()).toHaveText(
      'O seu pedido foi enviado com sucesso.'
    );
  }

  // ---------------------- FORMULÁRIO VAZIO ----------------------
    async clickCookie(): Promise<void> {
    const botaoCookies = this.page.locator('#onetrust-accept-btn-handler');
    if (await botaoCookies.isVisible()) {
      await botaoCookies.click();
    }
}

async validarMensagensDeErro(): Promise<void> {
  const erros = this.thomsonReutersElements.getMensagensErro();
  await expect(erros.first()).toHaveClass(/tr-Form-errorMessage/);
}

  async clickHomePage(): Promise<void> {
        const botaoCookies = this.page.locator('#onetrust-accept-btn-handler');
    if (await botaoCookies.isVisible()) {
      await botaoCookies.click();
    }
    await this.thomsonReutersElements.getHomePage().click();
  }

    async validarBanner(): Promise<void> {
    await expect(this.thomsonReutersElements.getBanner()).toBeVisible();
  }

}
