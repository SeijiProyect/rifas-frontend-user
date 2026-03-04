import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GlobalService } from 'src/app/common/global.service';
import { RifaService } from 'src/app/services/rifa.service';

@Component({
  selector: 'app-transfer',
  styleUrls: ['./transfer.component.scss'],
  templateUrl: './transfer.component.html',
})
export class TransferComponent implements OnInit {
  public rifas: any[] = [];
  public pasajero: string | undefined;
  public loading: boolean = false;
  public modalLoader = false;
  public showModal = false;
  public modalText = '';
  public modalFinish = false;
  private rifaSelected: any;
  public rifasSelectedArray: any = [];
  public contentLoader = false;
  public contentType = 'transfer';
  public contentText = '';
  public contentDescription = '';
  public rifasSolicitar: any[] = [];
  public miBolsa: any;
  public paraEntregar: any;
  public aRecibir: any;
  private regType: string | undefined;
  public solicitarStep = 1;
  public contactsInfo: any[] = [];
  public showMenu = true;
  public mailTransf = '';

  constructor(
    private _rifaService: RifaService,
    public globalService: GlobalService,
    public router: Router
  ) { }

  ngOnInit() {
    this.loading = false;
  }

  hideMenu() {
    this.showMenu = false;
  }

  getRifas() {
    this.changeContentType('transfer');
    this.loading = true;
    this.hideMenu();
    this._rifaService
      .getRifasToTransferByPasajero()
      .subscribe((response: any) => {
        let status = response.status;

        if (status != 'success') {
          status = 'error';
        }

        if (status == 'success') {
          this.rifas = response.data;
          this.rifas?.forEach((rifa) => {
            rifa.compradorFull = '';
            let comprador: any = '';
            let counter = 0;

            for (let talon of rifa) {
              if (counter === 0) {
                comprador = talon.Nombre;
              }
              if (talon.Nombre == null) {
                comprador = '';
                return;
              } else {
                const auxComprador = talon.Nombre;

                if (auxComprador.trim() !== comprador.trim()) {
                  comprador = '';
                  return;
                }
              }

              counter++;
            }

            if (counter === this.globalService.getCantidadTalones()) {
              rifa.compradorFull = comprador;
            }
          });
        }

        this.loading = false;
      });
  }

  getTransfDirecta() {
    this.changeContentType('transfDirecta');
    this.loading = true;
    this.hideMenu();
    this._rifaService
      .getRifasToTransferByPasajero()
      .subscribe((response: any) => {
        let status = response.status;

        if (status != 'success') {
          status = 'error';
        }

        if (status == 'success') {
          this.rifas = response.data;
          this.rifas?.forEach((rifa) => {
            rifa.compradorFull = '';
            let comprador: any = '';
            let counter = 0;

            for (let talon of rifa) {
              if (counter === 0) {
                comprador = talon.Nombre;
              }
              if (talon.Nombre == null) {
                comprador = '';
                return;
              } else {
                const auxComprador = talon.Nombre;

                if (auxComprador.trim() !== comprador.trim()) {
                  comprador = '';
                  return;
                }
              }

              counter++;
            }

            if (counter === this.globalService.getCantidadTalones()) {
              rifa.compradorFull = comprador;
            }
          });
        }

        this.loading = false;
      });
  }

  modalAction() {
    this.modalLoader = true;

    if (this.regType == 'transfer') {
      this._rifaService
        .putRifaBolsa(this.rifasSelectedArray)
        .subscribe((res: any) => {
          this.modalLoader = false;
          this.modalFinish = true;

          if (res.status === 'success') {
            this.modalText =
              'Ahora tus rifas están disponibles para ser solicitadas por otro pasajero.';
            this.getRifas();
          } else {
            this.modalText =
              'Hubo un problema al poner las rifas en la bolsa de transferencias, prueba nuevamente o comunicate con ' + this.globalService.getMailAddress();
          }
        });
    } else if (this.regType == 'quitar') {
      this._rifaService
        .quitarRifaBolsa(this.rifaSelected[0].Numero)
        .subscribe((res: any) => {
          this.modalLoader = false;
          this.modalFinish = true;

          if (res.status === 'success') {
            this.modalText =
              'Tu rifa ya no está en la bolsa de transferencias.';
            this.getRifas();
          } else {
            this.modalText =
              'Hubo un problema al quitar la rifa de la bolsa de transferencias, prueba nuevamente o comunicate con ' + this.globalService.getMailAddress();
          }
        });
    } else if (this.regType == 'solicitar') {
      console.log("Rifas a Solicitar:");
      console.log(this.rifasSelectedArray);
      this._rifaService
        .solicitarRifas(this.rifasSelectedArray)
        .subscribe((res: any) => {
          this.modalLoader = false;
          this.modalFinish = true;

          if (res.status === 'success') {
            this.modalText = 'Rifas solicitadas con éxito!';
            this.solicitarStep = 3;
            this.contentText = 'RIFAS SOLICITADAS CON ÉXITO';
            this.contentDescription = `Ponte en contacto para que te entreguen las rifas. Una vez que te las entreguen, ve a la sección “Pendientes de recepción” y confirma que ya las tienes. En ese momento las rifas dejarán de aparecerle a la persona que las tenía y ya te aparecerán a ti de forma inmediata y la responsabilidad de la venta pasará a ser tuya..`;
            this.contactsInfo = res.data;

            console.log("Datos contacto Dueno rifa solicitada:");
            console.log(res.data);
            // this.getRifas();
          } else {
            if (res.data == 'Uno o más talones no están disponibles.') {
              this.modalText =
                'Alguna de las rifas que estás solicitando ya no se encuentra en la bolsa.';
            } else {
              this.modalText =
                'Hubo un problema al solicitar la rifa de la bolsa de transferencias, prueba nuevamente o comunicate con ' + this.globalService.getMailAddress();
            }
          }
        });
    } else if (this.regType == 'transfDirecta') {
      this._rifaService
        .transferenciaDirecta(this.rifasSelectedArray, this.mailTransf)
        .subscribe((res: any) => {
          this.modalLoader = false;
          this.modalFinish = true;

          if (res.status === 'success') {
            this.modalText = 'Transferencia iniciada correctamente!';
            // this.solicitarStep = 3;
            this.contentText = 'TRANSFERENCIA INICIADA CORRECTAMENTE!';
            this.showMenu = true;
            // this.contentDescription = `Ponte en contacto pa  ra que te entreguen las rifas. Una vez que te las entreguen, ve a la sección “Pendientes de recepción” y confirma que ya las tienes. En ese momento las rifas dejarán de aparecerle a la persona que las tenía y ya te aparecerán a ti de forma inmediata y la responsabilidad de la venta pasará a ser tuya..`;
            this.contactsInfo = res.data;
            // this.getRifas();
          } else {
            if (res.data == 'Uno o más talones no están disponibles.') {
              this.modalText =
                'Alguna de las rifas que estás solicitando ya no se encuentra en la bolsa.';
            } else if (res.data == 'Pasajero a transferir inválido') {
              this.modalText =
                'No encontramos ningún pasajero registrado con el mail que ingresaste.';
            } else {
              this.modalText =
                'Hubo un problema al solicitar la rifa de la bolsa de transferencias, prueba nuevamente o comunicate con ' + this.globalService.getMailAddress();
            }
          }
        });
    } else if (this.regType == 'recibi') {
      this._rifaService
        .rifaEntregada(this.rifaSelected)
        .subscribe((res: any) => {
          this.modalLoader = false;
          this.modalFinish = true;

          if (res.status === 'success') {
            this.modalText = 'Ya puedes ver la rifa en tu cuenta.';
            // this.getRifas();
          } else {
            this.modalText =
              'Hubo un problema al quitar la rifa de la bolsa de transferencias, prueba nuevamente o comunicate con ' + this.globalService.getMailAddress();
          }
        });
    }
  }

  getBolsa() {
    this.loading = true;
    this.hideMenu();
    this.contentLoader = true;
    this.changeContentType('solicitar');
    this.solicitarStep = 1;
    this.rifasSelectedArray = [];
    this._rifaService.getBolsa().subscribe((res: any) => {
      // this.modalLoader = false;
      // this.modalFinish = true;

      this.contentLoader = false;
      this.loading = false;
      if (res.status === 'success') {
        // this.modalText = "Ahora tu rifa esta disponible para ser solicitada por otro pasajero.";
        // this.getRifas();
        this.rifasSolicitar = res.data;
        console.log("Respuesta talones en BOLSA:");
        console.log(res.data);
      } else {
        // this.modalText = "Hubo un problema al poner la rifa en la bolsa de transferencias, prueba nuevamente o comunicate con "+this.globalService.getMailAddress();
      }
    });
  }

  getBolsaByPasajero() {
    this.loading = true;
    this.hideMenu();
    this.contentLoader = true;
    this.changeContentType('mibolsa');
    this._rifaService.getBolsaByPasajero().subscribe((res: any) => {
      // this.modalLoader = false;
      // this.modalFinish = true;

      this.contentLoader = false;
      this.loading = false;
      if (res.status === 'success') {
        // this.modalText = "Ahora tu rifa esta disponible para ser solicitada por otro pasajero.";
        // this.getRifas();
        this.miBolsa = res.data;
      } else {
        // this.modalText = "Hubo un problema al poner la rifa en la bolsa de transferencias, prueba nuevamente o comunicate con "+this.globalService.getMailAddress();
      }
    });
  }

  getRifasParaEntregar() {
    this.contentLoader = true;
    this.loading = true;
    this.hideMenu();
    this.changeContentType('aentregar');
    this._rifaService.getRifasParaEntregar().subscribe((res: any) => {
      // this.modalLoader = false;
      // this.modalFinish = true;

      this.contentLoader = false;
      this.loading = false;
      if (res.status === 'success') {
        // this.modalText = "Ahora tu rifa esta disponible para ser solicitada por otro pasajero.";
        // this.getRifas();
        this.paraEntregar = res.data;
      } else {
        // this.modalText = "Hubo un problema al poner la rifa en la bolsa de transferencias, prueba nuevamente o comunicate con "+this.globalService.getMailAddress();
      }
    });
  }

  getRifasARecibir() {
    this.contentLoader = true;
    this.loading = true;
    this.hideMenu();
    this.changeContentType('arecibir');
    this._rifaService.getRifasARecibir().subscribe((res: any) => {
      // this.modalLoader = false;
      // this.modalFinish = true;

      this.contentLoader = false;
      this.loading = false;
      if (res.status === 'success') {
        // this.modalText = "Ahora tu rifa esta disponible para ser solicitada por otro pasajero.";
        // this.getRifas();
        this.aRecibir = res.data;
      } else {
        // this.modalText = "Hubo un problema al poner la rifa en la bolsa de transferencias, prueba nuevamente o comunicate con "+this.globalService.getMailAddress();
      }
    });
  }

  closeModal() {
    if (this.regType == 'recibi') {
      this.router.navigate(['/dashboard/rifas/list']);
    } else {
      this.showModal = false;
      this.rifaSelected = '';
      this.modalText = '';
    }
  }

  getModal(rifa: any, type: string | undefined) {
    if (type == 'transfer') {
      this.rifasSelectedArray = [];
      let txtRifas = '';
      this.rifas?.forEach((element) => {
        if (element.selected) {
          this.rifasSelectedArray.push(element);
          if (txtRifas == '') {
            txtRifas += element[0].Numero;
          } else {
            txtRifas += ', ' + element[0].Numero;
          }
        }
      });
      // this.rifaSelected = rifa;
      this.regType = type;
      this.modalFinish = false;
      if (this.rifasSelectedArray.length == 1) {
        this.modalText =
          '¿Deseas poner la rifa nro. ' + txtRifas + ' en la bolsa?';
      } else if (this.rifasSelectedArray.length == 0) {
        this.modalText = 'Debes seleccionar alguna rifa!';
        this.modalFinish = true;
      } else {
        this.modalText =
          '¿Deseas poner las rifas nro. ' + txtRifas + ' en la bolsa?';
      }
      this.showModal = true;
    } else if (type == 'quitar') {
      this.rifaSelected = rifa;
      this.regType = type;
      this.showModal = true;
      this.modalFinish = false;
      this.modalText =
        '¿Deseas quitar la rifa nro. ' +
        this.rifaSelected[0].Numero +
        ' de la bolsa de transferencias?';
    } else if (type == 'solicitar') {
      this.regType = type;
      this.modalFinish = false;
      // if (this.rifasSelectedArray.length == 1) {
      //   this.modalText = 'Deseas solicitar las rifas '+txtRifas+'?';
      // } else if (this.rifasSelectedArray.length == 0) {
      //   this.modalText = 'Debes seleccionar alguna rifa!';
      //   this.modalFinish = true;
      // } else {
      //   this.modalText = 'Deseas solicitar la rifa '+txtRifas+' en la bolsa?';
      // }
      this.showModal = true;
      this.modalAction();
    } else if (type == 'recibi') {
      this.rifaSelected = rifa.rifas;
      this.regType = type;
      this.showModal = true;
      this.modalFinish = false;
      this.modalText =
        '¿Has recibido las rifas  de ' + rifa.dueno.duenoName + '?';
    } else if (type == 'transfDirecta') {
      // this.rifaSelected = rifa.rifas;

      this.rifasSelectedArray = [];
      let txtRifas = '';
      this.rifas?.forEach((element) => {
        if (element.selected) {
          this.rifasSelectedArray.push(element);
          if (txtRifas == '') {
            txtRifas += element[0].Numero;
          } else {
            txtRifas += ', ' + element[0].Numero;
          }
        }
      });

      this.regType = type;
      this.showModal = true;
      this.modalFinish = false;
      this.mailTransf = this.mailTransf.trim();

      if (this.mailTransf == '' || !this.globalService.validateEmail(this.mailTransf)) {
        this.modalText = 'Formato de mail inválido o vacío!';
        this.modalFinish = true;
      } else if (this.rifasSelectedArray.length == 0) {
        this.modalText = 'Debes selecionar una rifa o más';
        this.modalFinish = true;
      } else if (this.rifasSelectedArray.length == 1) {
        this.modalText =
          '¿Deseas transferir la rifa ' +
          txtRifas +
          ' a ' +
          this.mailTransf +
          '?';
      } else {
        this.modalText =
          '¿Deseas transferir las rifas ' +
          txtRifas +
          ' a ' +
          this.mailTransf +
          '?';
      }
    }
  }

  changeContentType(pType = 'transfer') {
    if (pType == 'transfer') {
      this.contentText = 'SELECCIONA LAS RIFAS QUE DESEAS PONER EN LA BOLSA.';
      this.contentDescription = `Una vez en la bolsa, las mismas podrán ser solicitadas por cualquier persona.<br> 
Una vez que una persona solicita rifas tuyas, el sistema les dará los datos a ambos para que se pongan en contacto y realicen la entrega.<br>
<br>
Recuerda que mientras las rifas estén en la bolsa, no estarán disponibles para venderlas y la responsabilidad sobre las mismas sigue siendo tuya.`;
      this.contentType = 'transfer';
    } else if (pType == 'solicitar') {
      this.contentText = 'SELECCIONA LAS RIFAS QUE DESEAS SOLICITAR';
      this.contentDescription = ``;
      this.contentType = 'solicitar';
    } else if (pType == 'mibolsa') {
      this.contentText = 'ESTAS SON TUS RIFAS EN LA BOLSA';
      this.contentType = 'mibolsa';
      this.contentDescription = `Aquí se encuentran todas las rifas que pusiste en la bolsa a disposición para que otros estudiantes las agarren.<br>
Recuerda que mientras estén en la bolsa, no puedes vender estas rifas y las mismas no estarán disponibles para enviar un link de pago o marcarlas como pagas en el sistema”.
Si quieres sacar alguna rifa de la bolsa, haz click en el botón de "quitar" junto a la rifa.`;
    } else if (pType == 'aentregar') {
      this.contentText = 'ESTAS SON TUS RIFAS A ENTREGAR';
      this.contentType = 'aentregar';
      if (this.globalService.isDtyt) {
        this.contentDescription = `Aquí se encuentran todas las rifas que aún tienes pero que ya fueron pedidas por alguien. Ponte en contacto con estas personas de forma tal de hacerles llegar las rifas lo más rápido posible.<br>
        Te recordamos que mientras las rifas estén para entregar, la responsabilidad de las mismas sigue siendo tuya. Las rifas pasarán al sistema de la otra persona una vez que se realice la entrega y la otra persona confirme que las recibió.  `;
      } else if (this.globalService.isCcee) {
        this.contentDescription = `Aquí encontrarás las rifas que enviaste a un compañer@ pero que aún no fue confirmada la recepción por él o por ella.<br><br>
            Una vez que tu compañer@ confirme la recepción, ahi desaparecerá de esta sección y la rifa ya no aparecerá entre tus rifas.`;
      }
    } else if (pType == 'arecibir') {
      this.contentText = 'ESTAS SON TUS RIFAS A RECIBIR';
      this.contentType = 'arecibir';
      if (this.globalService.isDtyt) {
        this.contentDescription = `Aquí están todas las rifas que solicitaste pero aún no se te han entregado.<br>
        Ponte en contacto con los titulares actuales de las rifas para que te las entreguen cuanto antes. Para ver los datos de los titulares actuales, haz click en la rifa.<br>
        Una vez que te las entreguen, haz click en le botón "Confirmar Recepción" y la rifa automáticamente aparecerá en tu sistema y ya será tu responsabilidad la venta de la misma.`;
      } else if (this.globalService.isCcee) {
        this.contentDescription = `Aquí están todas las rifas que algún compañer@ te quiere transferir pero tu aún no confirmaste que las recibiste.<br>
        Ponte en contacto con el titular actuales de las rifas para que te las entreguen cuanto antes. 
        <br><br>
        Una vez que te las entreguen, haz click en le botón "Confirmar Recepción" y la rifa automáticamente aparecerá en tu sistema.`;
      }
    } else if (pType == 'transfDirecta' && this.globalService.isDtyt) {
      this.contentText = 'TRANSFERENCIA DIRECTA.';
      this.contentDescription = `En esta sección podrás enviar rifas a personas sin necesidad de ponerlas en la bolsa.
<br><br>
Para eso, ingresa el mail de la persona a la que le quieras transferir las rifas y luego selecciona las rifas que le quieras transferir.
<br><br>Importante:<br><br>
- Las rifas que quieras transferirle, no deben estar vendidas ni deben estar en la bolsa.<br>
- Asegúrate de que el email de la persona sea el que esta tenga en el sistema.
<br><br>
Una vez que hagas click en “confirmar”, la persona recibirá un mail en el cual se le avisa que tu le deseas transferir rifas. Para finalizar la transferencia, él/ella debe ir a “Pendientes de recepción” y confirmar que las recibió. De esta forma, las rifas aparecerán en su sistema y desaparecerán del tuyo.
Hasta que la persona no confirme que tiene las rifas, las mismas seguirán en tu sistema y será tu responsabilidad la venta. 
`;
      this.contentType = 'transfDirecta';
    } else if (pType == 'transfDirecta' && this.globalService.isCcee) {
      this.contentText = 'TRANSFERENCIA DIRECTA.';
      this.contentDescription = `Ingresa el mail de la persona a la que le quieras transferir las rifas y luego selecciona las rifas que le quieras transferir.<br><br>

<strong>Importante:</strong><br><br>

- Las rifas que quieras transferirle, no deben estar vendidas.<br>
- Asegúrate de que el email de la persona sea el que esta tenga en el sistema.<br><br>

Una vez que hagas click en “confirmar”, la otra persona recibirá un mail en el cual se le avisa que tu le deseas transferir rifas. Para finalizar la transferencia, él/ella debe ir a “Pendientes de recepción” y confirmar que las recibió.  <br>
De esta forma, las rifas aparecerán en su sistema y desaparecerán del tuyo. Hasta que la persona no confirme que tiene las rifas, las mismas seguirán en tu sistema y será tu responsabilidad la venta. 
`;
      this.contentType = 'transfDirecta';
    }
  }

  quitar() { }

  selectRifa(rifa: { selected: boolean }, type: any) {
    if (rifa.selected) {
      rifa.selected = false;
    } else {
      rifa.selected = true;
    }
  }

  nextStep() {
    let aux = {
      owner: '',
      rifas: [] as any,
    };
    let result = [];

    if (this.rifasSolicitar != undefined) {
      this.rifasSolicitar.forEach((element: any) => {
        console.log("Elementos dentro de solicitar:");
        console.log(element);
        let lFlag = false;
        if (element.selected) {
          this.rifasSelectedArray.forEach((selec: any) => {
            if (selec.owner == element.Sorteos[0].pasajero_id) {
              lFlag = true;
              selec.rifas.push(element);
            }
          });

          if (!lFlag) {
            aux.owner = element.Sorteos[0].pasajero_id;
            aux.rifas.push(element);
            this.rifasSelectedArray.push({
              owner: element.Sorteos[0].pasajero_id,
              rifas: [element],
            });
          }
        }
      });
    }

    if (this.rifasSelectedArray.length == 0) {
      return;
    }

    console.log("Numeros seleccionados de bolsa");
    console.log(this.rifasSelectedArray);

    this.solicitarStep = 2;
    this.contentText = '¿DESEAS SOLICITAR LAS SIGUIENTES RIFAS?';
    this.contentDescription = ``;
  }
}
