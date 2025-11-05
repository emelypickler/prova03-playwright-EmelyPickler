import { Locator, Page } from '@playwright/test';
import BaseElements from './BaseElements';

export default class ThomsonReutersElements extends BaseElements {
  constructor(readonly page: Page) {
    super(page);
    this.page = page;
  }

  getCampoNome(): Locator {
    return this.page.locator('input[name="firstName"]');
  }

  getCampoSobrenome(): Locator {
    return this.page.locator('input[name="lastName"]');
  }

  getCampoEmail(): Locator {
    return this.page.locator('input[name="emailAddress"]');
  }

  getCampoEmpresa(): Locator {
    return this.page.locator('input[name="company"]');
  }

  getCampoCargo(): Locator {
    return this.page.locator('select[name="jobFunction"]');
  }

  getCampoTelefone(): Locator {
    return this.page.locator('input[name="busPhone"]');
  }

  getCampoTipoSolucao(): Locator {
    return this.page.locator('select[name="solucao"]');
  }

  getCheckPoliticaPrivacidade(): Locator {
    return this.page.locator('label:has-text("Ao enviar este formulário")');
  }

  getBotaoEnviar(): Locator {
    return this.page.locator('button[type="submit"]');
  }

  getMensagemSucesso(): Locator {
    return this.page.locator(
      'h1:has-text("O seu pedido foi enviado com sucesso.")'
    );
  }

  getMensagensErro(): Locator {
    return this.page.locator('.tr-Form-errorMessage');
  }

  getHomePage(): Locator {
    return this.page.locator('a[class="tr-BreadcrumbItem-inner"]').first();
  }

    getBanner(): Locator {
    return this.page.locator('div[class="tr-Section tr-Section--grayDark"]');
  }
}
