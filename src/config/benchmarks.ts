import { BenchmarkConfig } from '../types/campaign';

/**
 * Configuração de Benchmarks do Cliente
 *
 * Estrutura:
 * - geral: KPIs de referência gerais do cliente
 * - veiculos: KPIs específicos por veículo
 *   - kpis: KPIs gerais do veículo
 *   - tiposDeCompra: KPIs específicos por tipo de compra dentro do veículo
 *
 * Valores em percentual (ex: 25 = 25%)
 */
export const benchmarkConfig: BenchmarkConfig = {
  // Benchmark Geral do Cliente
  geral: {
    vtr: 25.0,   // 25% - Video Through Rate
    ctr: 1.0,    // 1%  - Click-Through Rate
    viewability: 70.0 // 70% - Viewability (padrão IAB)
  },

  // Benchmarks por Veículo
  veiculos: [
    {
      veiculo: 'Facebook',
      kpis: {
        vtr: 30.0,
        ctr: 1.2,
        viewability: 70.0
      },
      tiposDeCompra: {
        'Programática': {
          vtr: 28.0,
          ctr: 1.0,
          viewability: 70.0
        },
        'Reserva': {
          vtr: 32.0,
          ctr: 1.4,
          viewability: 70.0
        }
      }
    },
    {
      veiculo: 'Instagram',
      kpis: {
        vtr: 35.0,
        ctr: 1.5,
        viewability: 70.0
      },
      tiposDeCompra: {
        'Programática': {
          vtr: 33.0,
          ctr: 1.3,
          viewability: 70.0
        },
        'Reserva': {
          vtr: 37.0,
          ctr: 1.7,
          viewability: 70.0
        }
      }
    },
    {
      veiculo: 'TikTok',
      kpis: {
        vtr: 40.0,
        ctr: 2.0,
        viewability: 70.0
      },
      tiposDeCompra: {
        'Programática': {
          vtr: 38.0,
          ctr: 1.8,
          viewability: 70.0
        },
        'Reserva': {
          vtr: 42.0,
          ctr: 2.2,
          viewability: 70.0
        }
      }
    },
    {
      veiculo: 'LinkedIn',
      kpis: {
        vtr: 20.0,
        ctr: 0.8,
        viewability: 70.0
      },
      tiposDeCompra: {
        'Programática': {
          vtr: 18.0,
          ctr: 0.7,
          viewability: 70.0
        },
        'Reserva': {
          vtr: 22.0,
          ctr: 0.9,
          viewability: 70.0
        }
      }
    },
    {
      veiculo: 'YouTube',
      kpis: {
        vtr: 45.0,
        ctr: 0.5,
        viewability: 70.0
      },
      tiposDeCompra: {
        'Programática': {
          vtr: 43.0,
          ctr: 0.4,
          viewability: 70.0
        },
        'Reserva': {
          vtr: 47.0,
          ctr: 0.6,
          viewability: 70.0
        }
      }
    },
    {
      veiculo: 'Kwai',
      kpis: {
        vtr: 38.0,
        ctr: 1.8,
        viewability: 70.0
      },
      tiposDeCompra: {
        'Programática': {
          vtr: 36.0,
          ctr: 1.6,
          viewability: 70.0
        },
        'Reserva': {
          vtr: 40.0,
          ctr: 2.0,
          viewability: 70.0
        }
      }
    },
    {
      veiculo: 'Twitter',
      kpis: {
        vtr: 22.0,
        ctr: 1.0,
        viewability: 70.0
      },
      tiposDeCompra: {
        'Programática': {
          vtr: 20.0,
          ctr: 0.9,
          viewability: 70.0
        },
        'Reserva': {
          vtr: 24.0,
          ctr: 1.1,
          viewability: 70.0
        }
      }
    },
    {
      veiculo: 'Google Search',
      kpis: {
        vtr: 0.0,
        ctr: 3.0,
        viewability: 0.0
      },
      tiposDeCompra: {
        'Programática': {
          vtr: 0.0,
          ctr: 2.8,
          viewability: 0.0
        },
        'Reserva': {
          vtr: 0.0,
          ctr: 3.2,
          viewability: 0.0
        }
      }
    }
  ]
};

export const getVehicleBenchmark = (veiculo: string) => {
  return benchmarkConfig.veiculos.find(v => v.veiculo === veiculo);
};

export const getBenchmarkByVehicleAndType = (veiculo: string, tipoDeCompra: string) => {
  const vehicleBenchmark = getVehicleBenchmark(veiculo);
  if (!vehicleBenchmark) return null;

  return vehicleBenchmark.tiposDeCompra[tipoDeCompra] || vehicleBenchmark.kpis;
};
