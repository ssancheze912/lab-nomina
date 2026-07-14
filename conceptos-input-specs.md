## Documentación Funcional: Concepts

**Versión:** 1.0 | **Fecha:** 2026-05-26 | **Producto:** ERP Business — Nómina | **Área de Negocio:** Gestión de Nómina

Los conceptos de nómina son el catálogo base fundamental del sistema de liquidación. Cada concepto define un tipo de pago o deducción, su naturaleza (devengo o deducción), el modo de liquidación y todas las reglas de comportamiento durante el proceso de liquidación. Los conceptos son catálogos globales compartidos — no están ligados a una empresa específica — pero las empresas pueden activar o desactivar conceptos individualmente a través del override de `IsActive`.

**Tipo de Maestro:** Global (con overrides por compañía)

---

# Entidades

> **Entidades Proyectadas:**
Este feature utiliza entidades proyectadas de otros servicios (AccessManager) para referencias de campos de auditoría y FK cross-servicio. El detalle completo de estas entidades (campos, tipos de dato y convención de nombres) se encuentra en el documento **[Entidades Proyectadas](entidades-proyectadas.md)**.

> **Nota sobre tipos de campo en MasterPattern:** Los campos se clasifican en tres tipos según `FieldDefinition`:
> - **Standard** (`IsOverridable = false, IsCompanyOnly = false`): Campo base global. Su modificación requiere el permiso `update_global`.
> - **Overridable** (`IsOverridable = true`): Existe en tabla base y tabla Overrides. NULL en override = hereda del base.
> - **CompanyOnly** (`IsCompanyOnly = true`): Solo existe en la tabla de cada empresa, sin valor base global.

**Entidad principal:** Concepts (C#: `ConceptsEntity`)
**Tabla PostgreSQL:** `concepts`
**Tipo de Maestro:** Global

| Campo C# | Columna DB | Tipo de dato | Tipo Campo | Observación |
|---|---|---|---|---|
| ID | `id` | `uuid (v7)` | — | PK, generado con `Guid.CreateVersion7()` |
| Code | `code` | `string(10)` | Standard | Código de negocio. Requiere `update_global` |
| Name | `name` | `string(250)` | Standard | Nombre del concepto. Requiere `update_global` |
| Description | `description` | `string(2000)?` | Standard | Notas/descripción ampliada. Requiere `update_global` |
| IsActive | `is_active` | `bool` | Overridable | Estado. Cada empresa puede activar/desactivar independientemente |
| Abbreviation | `abbreviation` | `string(250)?` | Standard | Abreviatura. Requiere `update_global` |
| ModeCode | `mode_code` | [`ConceptsModeCodeEnum`](#conceptsmodecode) | Standard | Modo de liquidación. Requiere `update_global` |
| NatureType | `nature_type` | [`ConceptsNatureTypeEnum`](#conceptsnaturetype) | Standard | Naturaleza (Devengo/Deducción). Requiere `update_global` |
| IsBaseMode1 | `is_base_mode_1` | `bool` | Standard | Indicador básico modo 1 |
| IsAverageLiquidation | `is_average_liquidation` | `bool` | Standard | Liquidar promedio |
| BaseMode1Percentage | `base_mode_1_percentage` | `numeric(9,6)` | Standard | Porcentaje básico modo 1. Default: 0 |
| IsProportionalTransportSubsidy | `is_proportional_transport_subsidy` | `bool` | Standard | Aux. Transporte proporcional |
| Mode3ConceptGroupingID | `mode_3_concept_grouping_id` | `uuid?` | Standard | FK a `concept_groupings`. Agrupación modo 3 |
| Mode3TimeNotWorkedConceptGroupingID | `mode_3_time_not_worked_concept_grouping_id` | `uuid?` | Standard | FK a `concept_groupings`. Agrupación modo 3 TNL |
| Mode4ConceptGroupingID | `mode_4_concept_grouping_id` | `uuid?` | Standard | FK a `concept_groupings`. Agrupación modo 4 |
| IsActivity | `is_activity` | `bool` | Standard | Actividad habilitada |
| IsBaseMode5 | `is_base_mode_5` | `bool` | Standard | Indicador básico modo 5 |
| UnitPieceworkAmount | `unit_piecework_amount` | `numeric(28,6)` | Standard | Valor unitario de destajo. Default: 0 |
| HealthModality | `health_modality` | [`ConceptsHealthModalityEnum`](#conceptshealthmodality) | Standard | Modalidad de salud (modo 6) |
| Mode6ConceptGroupingID | `mode_6_concept_grouping_id` | `uuid?` | Standard | FK a `concept_groupings`. Agrupación modo 6 |
| InterestConceptID | `interest_concept_id` | `uuid?` | Standard | FK a `concepts` (auto-ref). Concepto de intereses |
| InterestPercentage | `interest_percentage` | `numeric(9,6)` | Standard | Porcentaje de intereses. Default: 0 |
| IsBonusJanuaryJuly | `is_bonus_january_july` | `bool` | Standard | Prima enero-julio |
| IsSeveranceJanuary | `is_severance_january` | `bool` | Standard | Cesantías enero |
| CalculationInterest | `calculation_interest` | [`ConceptsCalculationInterestEnum`](#conceptscalculationinterest) | Standard | Cálculo de intereses |
| PensionModality | `pension_modality` | [`ConceptsPensionModalityEnum`](#conceptspensionmodality) | Standard | Modalidad de pensión (modo 16) |
| Mode16ConceptGroupingID | `mode_16_concept_grouping_id` | `uuid?` | Standard | FK a `concept_groupings`. Agrupación modo 16 |
| DismissalBonusConceptID | `dismissal_bonus_concept_id` | `uuid?` | Standard | FK a `concepts` (auto-ref). Concepto bonificación despido |
| VacationCompensationConceptID | `vacation_compensation_concept_id` | `uuid?` | Standard | FK a `concepts` (auto-ref). Concepto vacaciones compensadas |
| NonBusinessDayVacationConceptID | `non_business_day_vacation_concept_id` | `uuid?` | Standard | FK a `concepts` (auto-ref). Concepto vacaciones no hábiles |
| VacationAdditionalConceptID | `vacation_additional_concept_id` | `uuid?` | Standard | FK a `concepts` (auto-ref). Concepto vacaciones adicionales |
| IsAddCompensationInAdditional | `is_add_compensation_in_additional` | `bool` | Standard | Sumar compensación en adicional |
| AmortizationTimeNotWorked | `amortization_time_not_worked` | [`ConceptsAmortizationTimeNotWorkedEnum`](#conceptsamortizationtimenotworked) | Standard | Amortización TNL |
| AdjustmentInPesosAmount | `adjustment_in_pesos_amount` | `numeric(28,6)` | Standard | Valor ajuste a pesos. Default: 0 |
| IsValueAbsenteeism | `is_value_absenteeism` | `bool` | Standard | Valorizar ausentismo |
| FlexCompProductType | `flex_comp_product_type` | [`ConceptsFlexCompProductTypeEnum`](#conceptsflexcompproducttype) | Standard | Tipo de producto compensación flexible (modo 60) |
| FlexCompPaymentMethod | `flex_comp_payment_method` | [`ConceptsFlexCompPaymentMethodEnum`](#conceptsflexcomppaymentmethod) | Standard | Forma de pago compensación flexible |
| IsFlexCompAffectsInstallment | `is_flex_comp_affects_installment` | `bool` | Standard | Afecta cupo en compensación flexible |
| IsBonusBasket | `is_bonus_basket` | `bool` | Standard | Indicador bono canasta |
| IsBaseMode99 | `is_base_mode_99` | `bool` | Standard | Indicador básico modo 99 |
| AccumulatedCoverage | `accumulated_coverage` | [`ConceptsAccumulatedCoverageEnum`](#conceptsaccumulatedcoverage) | Standard | Cubrimiento acumulado |
| TimeNotWorked | `time_not_worked` | [`ConceptsTimeNotWorkedEnum`](#conceptstimenotworked) | Standard | Indicador TNL |
| Absenteeism | `absenteeism` | [`ConceptsAbsenteeismEnum`](#conceptsabsenteeism) | Standard | Indicador ausentismo |
| ConsolidatedValuation | `consolidated_valuation` | [`ConceptsConsolidatedValuationEnum`](#conceptsconsolidatedvaluation) | Standard | Valorización consolidada |
| IsSaturday | `is_saturday` | `bool` | Standard | Incluye sábados |
| IsDays31 | `is_days_31` | `bool` | Standard | Incluye días 31 |
| AutoLiquidationConsolidatedValued | `auto_liquidation_consolidated_valued` | [`ConceptsAutoLiquidationConsolidatedValuedEnum`](#conceptsautoliquidationconsolidatedvalued) | Standard | Auto-liquidación valorización consolidada |
| EmployerPaidDisabilityConceptID | `employer_paid_disability_concept_id` | `uuid?` | Standard | FK a `concepts` (auto-ref). Concepto incapacidad pagada empresa |
| EmployerPaidDisabilityPercentage | `employer_paid_disability_percentage` | `numeric(9,6)` | Standard | Porcentaje incapacidad pagada empresa |
| EmployeeTypeLiquidationBase | `employee_type_liquidation_base` | [`ConceptsEmployeeTypeLiquidationBaseEnum`](#conceptsemployeetypeliquidationbase) | Standard | Base liquidación tipo empleado |
| GeneralIllnessRecognizedRate | `general_illness_recognized_rate` | [`ConceptsGeneralIllnessRecognizedRateEnum`](#conceptsgeneralillnessrecognizedrate) | Standard | Tasa reconocida enfermedad general |
| EmployerDisabilityDaysConceptID | `employer_disability_days_concept_id` | `uuid?` | Standard | FK a `concepts` (auto-ref). Concepto valor pagado compañía faltante |
| CompanyComplementLiquidationPercentage | `company_complement_liquidation_percentage` | `numeric(9,6)` | Standard | Porcentaje liquidación complemento empresa |
| AdjustComplementInDisability | `adjust_complement_in_disability` | [`ConceptsAdjustComplementInDisabilityEnum`](#conceptsadjustcomplementindisability) | Standard | Ajuste complemento en incapacidad |
| IntegralSalaryLoanConceptID | `integral_salary_loan_concept_id` | `uuid?` | Standard | FK a `concepts` (auto-ref). Concepto prestaciones salario integral |
| AverageIllnessGeneralMonths | `average_illness_general_months` | `smallint` | Standard | Meses promedio IBC enfermedad general |
| AverageMaternityMonths | `average_maternity_months` | `smallint` | Standard | Meses promedio IBC maternidad |
| AverageAccidentWorkMonths | `average_accident_work_months` | `smallint` | Standard | Meses promedio IBC accidente trabajo |
| AverageIllnessProfessionalMonths | `average_illness_professional_months` | `smallint` | Standard | Meses promedio IBC enfermedad profesional |
| BaseMode0Percentage | `base_mode_0_percentage` | `numeric(9,6)` | Standard | Porcentaje básico modo 0 |
| TimeNotWorkedClass | `time_not_worked_class` | [`ConceptsTimeNotWorkedClassEnum`](#conceptstimenotworkedclass) | Standard | Clase TNL. ATENCIÓN: valor HealthInsurerDisability = 2 (no 1) |
| IsBereavementPaternity | `is_bereavement_paternity` | `bool` | Standard | Licencia luto/paternidad |
| IsBereavementPaternityVacation | `is_bereavement_paternity_vacation` | `bool` | Standard | Licencia luto/paternidad con vacaciones |
| InstallmentType | `installment_type` | [`ConceptsInstallmentTypeEnum`](#conceptsinstallmenttype) | Standard | Tipo de cuota (modo 7) |
| FixedInstallment | `fixed_installment` | [`ConceptsFixedInstallmentEnum`](#conceptsfixedinstallment) | Standard | Cuota fija |
| MaxCap | `max_cap` | [`ConceptsMaxCapEnum`](#conceptsmaxcap) | Standard | Tope máximo |
| PeriodInstallment | `period_installment` | [`ConceptsPeriodInstallmentEnum`](#conceptsperiodinstallment) | Standard | Periodicidad cuota |
| GenericInstallmentPercentage | `generic_installment_percentage` | `numeric(9,6)` | Standard | Porcentaje cuota genérica |
| Mode7ConceptGroupingID | `mode_7_concept_grouping_id` | `uuid?` | Standard | FK a `concept_groupings`. Agrupación modo 7 |
| ProportionalConceptGroupingID | `proportional_concept_grouping_id` | `uuid?` | Standard | FK a `concept_groupings`. Agrupación proporcional |
| ExcludeInstallmentAmount | `exclude_installment_amount` | `numeric(28,6)` | Standard | Valor a excluir de cuota |
| IsAdvanceInstallment | `is_advance_installment` | `bool` | Standard | Anticipo de cuota |
| IsHousingSavings | `is_housing_savings` | `bool` | Standard | AFC (Ahorro Fomento Construcción) |
| IsContractLiquidation | `is_contract_liquidation` | `bool` | Standard | Liquidación de contrato |
| IsAccountLiquidationContract | `is_account_liquidation_contract` | `bool` | Standard | Cuenta liquidación contrato |
| IsProportionalGrouping | `is_proportional_grouping` | `bool` | Standard | Agrupación proporcional activa |
| IsProportionalFixedInstallment | `is_proportional_fixed_installment` | `bool` | Standard | Cuota fija proporcional |
| ProportionalInstallment | `proportional_installment` | [`ConceptsProportionalInstallmentEnum`](#conceptsproportionalinstallment) | Standard | Tipo cuota proporcional |
| FixedInstallmentAmount | `fixed_installment_amount` | `numeric(28,6)` | Standard | Valor cuota fija |
| IsBaseMode0 | `is_base_mode_0` | `bool` | Standard | **Campo calculado:** = (ModeCode == TimeNotWorked). No editar manualmente |
| IsZeroMovements | `is_zero_movements` | `bool` | Standard | Movimientos en cero. Default: false |
| ConsolidatedSafetyValuation | `consolidated_safety_valuation` | [`ConceptsConsolidatedSafetyValuationEnum`](#conceptsconsolidatedsafetyvaluation) | Standard | Valorización consolidada seguridad |
| IsParentalLeaveRule | `is_parental_leave_rule` | `bool` | Standard | Decreto 2126 (licencia parental) |
| AttachmentID | `attachment_id` | `uuid?` | Standard | Archivos adjuntos. Gestionado via componente adjuntos |
| Version | `version` | `uint (xmin)` | — | Concurrencia optimista. No asignar manualmente |
| CreatedAt | `created_at` | `DateTimeOffset` | — | Fecha de creación |
| CreatedByUserID | `created_by_user_id` | `uuid` | — | FK a `UserPrj.Id` |
| UpdatedAt | `updated_at` | `DateTimeOffset?` | — | Fecha de última actualización |
| UpdatedByUserID | `updated_by_user_id` | `uuid?` | — | FK a `UserPrj.Id`, nullable |

**Restricciones de la tabla:**
- `code` tiene UK: `uk_concepts_code ON concepts(code)`
- Modos únicos (un concepto por modo): `uk_concepts_unique_mode ON concepts(mode_code) WHERE mode_code IN (3, 4, 10, 13, 14, 15, 19, 20, 35, 50, 51, 55, 70, 71, 72, 73, 74, 75)`
- Modos exclusivamente de devengo (nature_type = 1 obligatorio): 3, 10, 13, 14, 15, 19, 20, 51, 55, 70, 71, 72, 73, 74, 75
- Modos exclusivamente de deducción (nature_type = 2 obligatorio): 6, 16
- `is_base_mode_0` es calculado: siempre = (mode_code = 0). No se edita en UI.

---

**Entidad Overrides:** ConceptsOverrides (C#: `ConceptsOverridesEntity`)
**Tabla PostgreSQL:** `concepts_overrides`
**Relación:** Configuración por compañía (clave compuesta)

> **Patrón MasterPattern:** La clave primaria es compuesta `(concepts_id, company_id)`.
> Los campos con `IsOverridable` son nullable: NULL = hereda del base, NOT NULL = usa el override.

| Campo C# | Columna DB | Tipo | Tipo Campo | Observación |
|---|---|---|---|---|
| ConceptsID | `concepts_id` | `uuid` | PK, FK | FK a `concepts.id` |
| CompanyID | `company_id` | `uuid` | PK, FK | FK a `companies_prj.id` |
| IsActive | `is_active` | `bool?` | IsOverridable | NULL = hereda del base; true/false = override de empresa |
| AssignedAt | `assigned_at` | `DateTimeOffset` | — | Fecha de asignación a la compañía |
| AssignedByUserID | `assigned_by_user_id` | `uuid` | — | FK a `UserPrj.Id` |
| ModifiedAt | `modified_at` | `DateTimeOffset?` | — | Nullable |
| ModifiedByUserID | `modified_by_user_id` | `uuid?` | — | FK a `UserPrj.Id`, nullable |

---

# Enumeraciones

<a id="conceptsmodecode"></a>
**ConceptsModeCodeEnum** (C#: `ConceptsModeCodeEnum`)

Determina el algoritmo de cálculo aplicado durante la liquidación. Es el discriminador principal del concepto — cada modo activa un conjunto específico de campos y validaciones.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `TimeNotWorked` | Ausencias, incapacidades, licencias |
| 1 | `TimeWorked` | Salario básico, horas ordinarias |
| 2 | `ConnectivitySubsidy` | Auxilio conectividad |
| 3 | `TransportSubsidy` | Subsidio de transporte |
| 4 | `IncomeTaxWithholding` | Retención en la fuente (IRPF Colombia) |
| 5 | `Piecework` | Trabajo por unidad (valor unitario de destajo) |
| 6 | `HealthInsurer` | Aportes salud (EPS) |
| 7 | `Installments` | Deducciones periódicas (libranzas, sindicatos) |
| 8 | `Loans` | Amortización de préstamos |
| 9 | `Interest` | Intereses sobre cesantías |
| 10 | `LegalBonus` | Prima legal semestral |
| 12 | `AboveStatutoryBenefit` | Prestaciones por encima de la ley |
| 13 | `PaidSeverance` | Cesantías pagadas |
| 14 | `SeveranceInterest` | Intereses sobre cesantías |
| 15 | `SeveranceDeposit` | Consignación cesantías a fondos |
| 16 | `PensionFund` | Aportes a pensión (AFP) |
| 19 | `Indemnification` | Indemnización por despido |
| 20 | `Vacation` | Vacaciones |
| 30 | `Disbursements` | Desembolsos directos |
| 35 | `TimeNotWorkedAdvances` | Anticipos de tiempo no laborado |
| 50 | `NegativeBalances` | Saldos negativos |
| 51 | `PesoAdjustment` | Ajuste a pesos enteros |
| 55 | `Absence` | Ausentismo (diferente a incapacidades) |
| 60 | `FlexComp` | Compensación flexible por tipos de producto |
| 70 | `ServiceBonus` | Bonificación servicios prestados |
| 71 | `ServicePremium` | Prima de servicios |
| 72 | `RecreationBonus` | Bonificación recreación |
| 73 | `AboveStatutoryVacationPremium` | Prima extralegal vacaciones |
| 74 | `AboveStatutoryServicePremium` | Prima extralegal servicios |
| 75 | `LegalChristmasPremium` | Prima legal de navidad |
| 99 | `Others` | Conceptos genéricos sin modo específico |

---

<a id="conceptsnaturetype"></a>
**ConceptsNatureTypeEnum** (C#: `ConceptsNatureTypeEnum`)

Clasifica el concepto como generador de ingresos o descuentos al empleado.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 1 | `Earning` | Genera ingresos al empleado (salario, horas extras, primas) |
| 2 | `Deduction` | Descuenta del pago al empleado (salud, pensión, préstamos) |

---

<a id="conceptshealthmodality"></a>
**ConceptsHealthModalityEnum** (C#: `ConceptsHealthModalityEnum`)

Modalidad del sistema de salud aplicable al concepto modo 6. Solo puede existir un concepto por modalidad.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `Mandatory` | Salud obligatoria (EPS) |
| 1 | `ComplementaryPlan` | Plan complementario de salud |

---

<a id="conceptscalculationinterest"></a>
**ConceptsCalculationInterestEnum** (C#: `ConceptsCalculationInterestEnum`)

Define la base y el resultado de cálculo de intereses para conceptos modo 9 y 14.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `GrossBaseGrossInterest` | Base bruta, interés bruto |
| 1 | `NetBaseNetInterest` | Base neta, interés neto |
| 2 | `NetBaseGrossInterest` | Base neta, interés bruto |

---

<a id="conceptspensionmodality"></a>
**ConceptsPensionModalityEnum** (C#: `ConceptsPensionModalityEnum`)

Modalidad del fondo de pensión para conceptos modo 16. Solo puede existir un concepto por modalidad.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `Mandatory` | Pensión obligatoria |
| 1 | `Solidarity` | Fondo de solidaridad pensional |
| 2 | `VoluntaryContributions` | Aportes voluntarios |
| 3 | `HousingSavingsContributions` | Aportes AFC |
| 4 | `SolidarityLaw797` | Solidaridad Ley 797 |
| 5 | `VoluntaryContributionMandatoryFund` | Aporte voluntario fondo obligatorio |
| 6 | `MandatoryPrivateFund` | Fondo privado obligatorio |
| 7 | `VoluntaryContributionsPensionReform` | Aportes voluntarios reforma pensional |

---

<a id="conceptsamortizationtimenotworked"></a>
**ConceptsAmortizationTimeNotWorkedEnum** (C#: `ConceptsAmortizationTimeNotWorkedEnum`)

Forma en que se amortiza el tiempo no laborado.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `All` | Amortización total |
| 1 | `AccruedPeriod` | Proporcional al período acumulado |

---

<a id="conceptsflexcompproducttype"></a>
**ConceptsFlexCompProductTypeEnum** (C#: `ConceptsFlexCompProductTypeEnum`)

Tipo de producto de compensación flexible para conceptos modo 60. Los tipos `EmployeePension`, `Overtime` y `EmployerPension` solo admiten un concepto cada uno.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `EmployeePension` | Pensión empleado (forma pago: Cruce; afecta cupo: sí) |
| 1 | `Overtime` | Horas extras (forma pago: Efectivo; no afecta cupo) |
| 2 | `Bonuses` | Bonificaciones |
| 3 | `Others` | Otros productos flexibles |
| 4 | `AdditionalVoluntaryPension` | Pensión voluntaria adicional |
| 5 | `EmployerPension` | Pensión empresa (forma pago: Cruce; no afecta cupo) |

---

<a id="conceptsflexcomppaymentmethod"></a>
**ConceptsFlexCompPaymentMethodEnum** (C#: `ConceptsFlexCompPaymentMethodEnum`)

Forma de pago del beneficio de compensación flexible.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `Cash` | Efectivo (obligatorio para HorasExtras) |
| 1 | `Crossing` | Cruce (obligatorio para PensionEmpleado, PensionEmpresa, PensionVoluntariaAdicional) |
| 2 | `Savings` | Ahorro |

---

<a id="conceptsaccumulatedcoverage"></a>
**ConceptsAccumulatedCoverageEnum** (C#: `ConceptsAccumulatedCoverageEnum`)

Define cómo se determina la cobertura del acumulado de incapacidades.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `ByDocumentSettledDays` | Según días liquidados en el documento |
| 1 | `ByDocumentLapseDays` | Según días del lapso en el documento |
| 2 | `TakeSettledValue` | Toma el valor liquidado |

---

<a id="conceptstimenotworked"></a>
**ConceptsTimeNotWorkedEnum** (C#: `ConceptsTimeNotWorkedEnum`)

Indica si el concepto participa en el cálculo de TNL y de qué forma.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `No` | No participa en TNL |
| 1 | `InPayment` | Participa en pago TNL |
| 2 | `InAveragePayment` | Participa en pago promedio TNL |
| 3 | `AverageOnly` | Solo en promedio |

---

<a id="conceptsabsenteeism"></a>
**ConceptsAbsenteeismEnum** (C#: `ConceptsAbsenteeismEnum`)

Comportamiento del concepto respecto al ausentismo.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `Normal` | Comportamiento normal |
| 1 | `Absence` | Descuenta del pago como ausentismo |

---

<a id="conceptsconsolidatedvaluation"></a>
**ConceptsConsolidatedValuationEnum** (C#: `ConceptsConsolidatedValuationEnum`)

Base para la valorización en el consolidado de nómina.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `PreviousMonthContribBaseIncome` | IBC mes anterior |
| 1 | `ContractSalary` | Salario del contrato |

---

<a id="conceptsautoliquidationconsolidatedvalued"></a>
**ConceptsAutoLiquidationConsolidatedValuedEnum** (C#: `ConceptsAutoLiquidationConsolidatedValuedEnum`)

Base para auto-liquidación en el consolidado valorizado.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `PreviousMonthContribBaseIncome` | IBC mes anterior |
| 1 | `ContractSalary` | Salario del contrato |

---

<a id="conceptsemployeetypeliquidationbase"></a>
**ConceptsEmployeeTypeLiquidationBaseEnum** (C#: `ConceptsEmployeeTypeLiquidationBaseEnum`)

Base de liquidación según el tipo de empleado para incapacidades.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `BasicSalary` | Salario básico |
| 1 | `PreviousPeriodsContribBaseIncome` | IBC de períodos anteriores |

---

<a id="conceptsgeneralillnessrecognizedrate"></a>
**ConceptsGeneralIllnessRecognizedRateEnum** (C#: `ConceptsGeneralIllnessRecognizedRateEnum`)

Tasa de reconocimiento de incapacidad por enfermedad general del empleador.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `TwoThirds` | Dos terceras partes (66.67%) |
| 1 | `All` | Completo (100%) |

---

<a id="conceptsadjustcomplementindisability"></a>
**ConceptsAdjustComplementInDisabilityEnum** (C#: `ConceptsAdjustComplementInDisabilityEnum`)

Define cómo se calcula el ajuste del complemento en incapacidades.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `Calculated` | Calculado automáticamente |
| 1 | `Basic` | Basado en salario básico |
| 2 | `Minimum` | Basado en salario mínimo |
| 3 | `ContribBaseIncome` | Basado en IBC |

---

<a id="conceptstimenotworkedclass"></a>
**ConceptsTimeNotWorkedClassEnum** (C#: `ConceptsTimeNotWorkedClassEnum`)

Clase del tiempo no laborado. IMPORTANTE: el valor `HealthInsurerDisability` es 2, NO 1 — el valor 1 no existe en el sistema.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `Others` | Otros tipos de TNL |
| 2 | `HealthInsurerDisability` | Incapacidad EPS |

---

<a id="conceptsinstallmenttype"></a>
**ConceptsInstallmentTypeEnum** (C#: `ConceptsInstallmentTypeEnum`)

Tipo de cuota para conceptos modo 7.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `PercentageOverSalaryConceptGroup` | Porcentaje sobre grupo de conceptos de sueldo |
| 1 | `InPesos` | Valor en pesos |

---

<a id="conceptsfixedinstallment"></a>
**ConceptsFixedInstallmentEnum** (C#: `ConceptsFixedInstallmentEnum`)

Modo de aplicación de la cuota fija.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `Individual` | Cuota individual por empleado |
| 1 | `Generic` | Cuota genérica (mismo valor para todos) |

---

<a id="conceptsmaxcap"></a>
**ConceptsMaxCapEnum** (C#: `ConceptsMaxCapEnum`)

Tope máximo aplicable a la cuota.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `No` | Sin tope |
| 1 | `Yes` | Con tope |
| 2 | `AmountPerInstallment` | Tope por valor de cuota |

---

<a id="conceptsperiodinstallment"></a>
**ConceptsPeriodInstallmentEnum** (C#: `ConceptsPeriodInstallmentEnum`)

Periodicidad de la cuota en modo 7.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `UniquePerLapse` | Única por lapso |
| 1 | `PerPayrollPeriod` | Por período de nómina |

---

<a id="conceptsproportionalinstallment"></a>
**ConceptsProportionalInstallmentEnum** (C#: `ConceptsProportionalInstallmentEnum`)

Tipo de cuota proporcional para modo 7 con agrupación proporcional activa.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `Fixed` | Cuota fija sin proporcionalidad |
| 1 | `ProportionalToTimeWorked` | Proporcional al tiempo laborado |
| 2 | `ProportionalToTimeWorkedWorkingDays` | Proporcional al tiempo laborado (días hábiles) |
| 3 | `ProportionalToTimeWorkedWithoutExceedingFrequency` | Proporcional sin exceder frecuencia |
| 4 | `ProportionalToTimeWorkedWorkingDaysExcludingSaturdays` | Proporcional días hábiles sin sábados |

---

<a id="conceptsconsolidatedsafetyvaluation"></a>
**ConceptsConsolidatedSafetyValuationEnum** (C#: `ConceptsConsolidatedSafetyValuationEnum`)

Base para la valorización de seguridad social en el consolidado.

| Valor | Nombre C# | Descripción funcional |
|---|---|---|
| 0 | `PreviousMonthContribBaseIncome` | IBC mes anterior |
| 1 | `ContractSalary` | Salario del contrato |

---

## Implementación del Patrón Global + Override

> Este maestro implementa el patrón **Global** (con overrides por compañía) utilizando `Siesa.MaterPattern`.
> El servicio debe extender `BaseMasterService<ConceptsEntity>` para heredar la lógica de resolución de overrides.

### Campos Sobrescribibles por Compañía

| Campo | ¿Sobrescribible? | Observación |
|---|---|---|
| `Code` | ❌ No | Standard — identifica el concepto globalmente |
| `Name` | ❌ No | Standard — nombre oficial del concepto |
| `IsActive` | ✅ Sí | Cada empresa puede activar/desactivar independientemente |
| Todos los demás campos | ❌ No | Standard — definición global del concepto |

### Configuración en ConceptsDefinition

```csharp
public static readonly MasterDefinition DEFINITION = new()
{
    Name = "Concepts",
    Type = MasterType.GLOBAL,
    OverridesTableName = "concepts_overrides",
    Fields =
    [
        new FieldDefinition { FieldName = "Code", IsOverridable = false },
        new FieldDefinition { FieldName = "Name", IsOverridable = false },
        new FieldDefinition { FieldName = "Description", IsOverridable = false },
        new FieldDefinition { FieldName = "IsActive", IsOverridable = true },
        new FieldDefinition { FieldName = "Abbreviation", IsOverridable = false },
        new FieldDefinition { FieldName = "ModeCode", IsOverridable = false },
        new FieldDefinition { FieldName = "NatureType", IsOverridable = false },
        new FieldDefinition { FieldName = "IsBaseMode1", IsOverridable = false },
        new FieldDefinition { FieldName = "IsAverageLiquidation", IsOverridable = false },
        new FieldDefinition { FieldName = "BaseMode1Percentage", IsOverridable = false },
        new FieldDefinition { FieldName = "IsProportionalTransportSubsidy", IsOverridable = false },
        new FieldDefinition { FieldName = "Mode3ConceptGroupingID", IsOverridable = false },
        new FieldDefinition { FieldName = "Mode3TimeNotWorkedConceptGroupingID", IsOverridable = false },
        new FieldDefinition { FieldName = "Mode4ConceptGroupingID", IsOverridable = false },
        new FieldDefinition { FieldName = "IsActivity", IsOverridable = false },
        new FieldDefinition { FieldName = "IsBaseMode5", IsOverridable = false },
        new FieldDefinition { FieldName = "UnitPieceworkAmount", IsOverridable = false },
        new FieldDefinition { FieldName = "HealthModality", IsOverridable = false },
        new FieldDefinition { FieldName = "Mode6ConceptGroupingID", IsOverridable = false },
        new FieldDefinition { FieldName = "InterestConceptID", IsOverridable = false },
        new FieldDefinition { FieldName = "InterestPercentage", IsOverridable = false },
        new FieldDefinition { FieldName = "IsBonusJanuaryJuly", IsOverridable = false },
        new FieldDefinition { FieldName = "IsSeveranceJanuary", IsOverridable = false },
        new FieldDefinition { FieldName = "CalculationInterest", IsOverridable = false },
        new FieldDefinition { FieldName = "PensionModality", IsOverridable = false },
        new FieldDefinition { FieldName = "Mode16ConceptGroupingID", IsOverridable = false },
        new FieldDefinition { FieldName = "DismissalBonusConceptID", IsOverridable = false },
        new FieldDefinition { FieldName = "VacationCompensationConceptID", IsOverridable = false },
        new FieldDefinition { FieldName = "NonBusinessDayVacationConceptID", IsOverridable = false },
        new FieldDefinition { FieldName = "VacationAdditionalConceptID", IsOverridable = false },
        new FieldDefinition { FieldName = "IsAddCompensationInAdditional", IsOverridable = false },
        new FieldDefinition { FieldName = "AmortizationTimeNotWorked", IsOverridable = false },
        new FieldDefinition { FieldName = "AdjustmentInPesosAmount", IsOverridable = false },
        new FieldDefinition { FieldName = "IsValueAbsenteeism", IsOverridable = false },
        new FieldDefinition { FieldName = "FlexCompProductType", IsOverridable = false },
        new FieldDefinition { FieldName = "FlexCompPaymentMethod", IsOverridable = false },
        new FieldDefinition { FieldName = "IsFlexCompAffectsInstallment", IsOverridable = false },
        new FieldDefinition { FieldName = "IsBonusBasket", IsOverridable = false },
        new FieldDefinition { FieldName = "IsBaseMode99", IsOverridable = false },
        new FieldDefinition { FieldName = "AccumulatedCoverage", IsOverridable = false },
        new FieldDefinition { FieldName = "TimeNotWorked", IsOverridable = false },
        new FieldDefinition { FieldName = "Absenteeism", IsOverridable = false },
        new FieldDefinition { FieldName = "ConsolidatedValuation", IsOverridable = false },
        new FieldDefinition { FieldName = "IsSaturday", IsOverridable = false },
        new FieldDefinition { FieldName = "IsDays31", IsOverridable = false },
        new FieldDefinition { FieldName = "AutoLiquidationConsolidatedValued", IsOverridable = false },
        new FieldDefinition { FieldName = "EmployerPaidDisabilityConceptID", IsOverridable = false },
        new FieldDefinition { FieldName = "EmployerPaidDisabilityPercentage", IsOverridable = false },
        new FieldDefinition { FieldName = "EmployeeTypeLiquidationBase", IsOverridable = false },
        new FieldDefinition { FieldName = "GeneralIllnessRecognizedRate", IsOverridable = false },
        new FieldDefinition { FieldName = "EmployerDisabilityDaysConceptID", IsOverridable = false },
        new FieldDefinition { FieldName = "CompanyComplementLiquidationPercentage", IsOverridable = false },
        new FieldDefinition { FieldName = "AdjustComplementInDisability", IsOverridable = false },
        new FieldDefinition { FieldName = "IntegralSalaryLoanConceptID", IsOverridable = false },
        new FieldDefinition { FieldName = "AverageIllnessGeneralMonths", IsOverridable = false },
        new FieldDefinition { FieldName = "AverageMaternityMonths", IsOverridable = false },
        new FieldDefinition { FieldName = "AverageAccidentWorkMonths", IsOverridable = false },
        new FieldDefinition { FieldName = "AverageIllnessProfessionalMonths", IsOverridable = false },
        new FieldDefinition { FieldName = "BaseMode0Percentage", IsOverridable = false },
        new FieldDefinition { FieldName = "TimeNotWorkedClass", IsOverridable = false },
        new FieldDefinition { FieldName = "IsBereavementPaternity", IsOverridable = false },
        new FieldDefinition { FieldName = "IsBereavementPaternityVacation", IsOverridable = false },
        new FieldDefinition { FieldName = "InstallmentType", IsOverridable = false },
        new FieldDefinition { FieldName = "FixedInstallment", IsOverridable = false },
        new FieldDefinition { FieldName = "MaxCap", IsOverridable = false },
        new FieldDefinition { FieldName = "PeriodInstallment", IsOverridable = false },
        new FieldDefinition { FieldName = "GenericInstallmentPercentage", IsOverridable = false },
        new FieldDefinition { FieldName = "Mode7ConceptGroupingID", IsOverridable = false },
        new FieldDefinition { FieldName = "ProportionalConceptGroupingID", IsOverridable = false },
        new FieldDefinition { FieldName = "ExcludeInstallmentAmount", IsOverridable = false },
        new FieldDefinition { FieldName = "IsAdvanceInstallment", IsOverridable = false },
        new FieldDefinition { FieldName = "IsHousingSavings", IsOverridable = false },
        new FieldDefinition { FieldName = "IsContractLiquidation", IsOverridable = false },
        new FieldDefinition { FieldName = "IsAccountLiquidationContract", IsOverridable = false },
        new FieldDefinition { FieldName = "IsProportionalGrouping", IsOverridable = false },
        new FieldDefinition { FieldName = "IsProportionalFixedInstallment", IsOverridable = false },
        new FieldDefinition { FieldName = "ProportionalInstallment", IsOverridable = false },
        new FieldDefinition { FieldName = "FixedInstallmentAmount", IsOverridable = false },
        new FieldDefinition { FieldName = "IsBaseMode0", IsOverridable = false },
        new FieldDefinition { FieldName = "IsZeroMovements", IsOverridable = false },
        new FieldDefinition { FieldName = "ConsolidatedSafetyValuation", IsOverridable = false },
        new FieldDefinition { FieldName = "IsParentalLeaveRule", IsOverridable = false },
        new FieldDefinition { FieldName = "AttachmentID", IsOverridable = false },
    ]
};
```

---

## Endpoint Search (Backend)

> **Nota:** El **MasterPattern** (`Siesa.MaterPattern`) ya incluye internamente la librería `Siesa.BusinessUtilities.LookupFieldQueryBuilder` y expone por defecto el endpoint `Search` para cada entidad registrada. No es necesario implementarlo manualmente; al configurar la entidad en el MasterPattern, el endpoint queda disponible automáticamente para que el componente **LookupField** pueda consumirla desde otros maestros.

---

## Campos con Control LookupField (Frontend)

> **Nota sobre controles de entidad:** Los campos que son llaves foráneas (FK) a otras entidades y que el usuario selecciona en la interfaz se implementarán utilizando el componente **LookupField**.

| Campo | Entidad Referenciada | Campos visibles en lista | Uso |
|---|---|---|---|
| Mode3ConceptGroupingID | `concept_groupings` (`ConceptGroupings`) | code, name | Agrupación modo 3 (obligatoria) |
| Mode3TimeNotWorkedConceptGroupingID | `concept_groupings` (`ConceptGroupings`) | code, name | Agrupación modo 3 TNL |
| Mode4ConceptGroupingID | `concept_groupings` (`ConceptGroupings`) | code, name | Agrupación modo 4 |
| Mode6ConceptGroupingID | `concept_groupings` (`ConceptGroupings`) | code, name | Agrupación modo 6 |
| InterestConceptID | `concepts` (`Concepts`) | code, name | Concepto de intereses (filtrado: modo = Interest) |
| Mode16ConceptGroupingID | `concept_groupings` (`ConceptGroupings`) | code, name | Agrupación modo 16 (habilitar solo para modalidades específicas) |
| DismissalBonusConceptID | `concepts` (`Concepts`) | code, name | Concepto bonificación despido |
| VacationCompensationConceptID | `concepts` (`Concepts`) | code, name | Concepto vacaciones compensadas |
| NonBusinessDayVacationConceptID | `concepts` (`Concepts`) | code, name | Concepto vacaciones no hábiles |
| VacationAdditionalConceptID | `concepts` (`Concepts`) | code, name | Concepto vacaciones adicionales |
| EmployerPaidDisabilityConceptID | `concepts` (`Concepts`) | code, name | Concepto incapacidad pagada empresa (filtrado: modo = Others) |
| EmployerDisabilityDaysConceptID | `concepts` (`Concepts`) | code, name | Concepto valor pagado empresa faltante |
| IntegralSalaryLoanConceptID | `concepts` (`Concepts`) | code, name | Concepto prestaciones salario integral |
| Mode7ConceptGroupingID | `concept_groupings` (`ConceptGroupings`) | code, name | Agrupación modo 7 |
| ProportionalConceptGroupingID | `concept_groupings` (`ConceptGroupings`) | code, name | Agrupación proporcional (habilitar solo si IsProportionalGrouping) |

**Nota:** El campo `AttachmentID` no utiliza LookupField — se gestiona mediante un componente especializado de archivos adjuntos.

---

# Diagrama de Modelo Entidad-Relación (MER)

```mermaid
erDiagram
    concepts {
        uuid id PK
        string_10 code UK
        string_250 name
        string_2000 description
        bool is_active
        string_250 abbreviation
        smallint mode_code
        smallint nature_type
        bool is_base_mode_1
        bool is_average_liquidation
        numeric_9_6 base_mode_1_percentage
        bool is_proportional_transport_subsidy
        uuid mode_3_concept_grouping_id FK
        uuid mode_7_concept_grouping_id FK
        uuid mode_16_concept_grouping_id FK
        uuid interest_concept_id FK
        uuid employer_paid_disability_concept_id FK
        uuid vacation_additional_concept_id FK
        bool is_base_mode_0
        bool is_zero_movements
        uuid attachment_id
        uint version
        timestamptz created_at
        uuid created_by_user_id FK
        timestamptz updated_at
        uuid updated_by_user_id FK
    }
    concepts_overrides {
        uuid concepts_id PK_FK
        uuid company_id PK_FK
        bool is_active
        timestamptz assigned_at
        uuid assigned_by_user_id FK
        timestamptz modified_at
        uuid modified_by_user_id FK
    }
    concept_groupings {
        uuid id PK
        string code
        string name
    }
    companies_prj {
        uuid id PK
        string code
        string name
        timestamptz source_updated_at
        timestamptz last_synced_at
    }
    users_prj {
        uuid id PK
        string username
        string full_name
        timestamptz source_updated_at
        timestamptz last_synced_at
    }
    concepts ||--o{ concepts_overrides : "has overrides"
    concepts_overrides }o--|| companies_prj : "company_id"
    concepts }o--|| concept_groupings : "mode groupings (7 FK)"
    concepts }o--o| concepts : "self-references (8 FK)"
    concepts }o--|| users_prj : "created_by_user_id"
    concepts_overrides }o--|| users_prj : "assigned_by_user_id"
```

---

## Índices

```sql
-- PK
ALTER TABLE concepts ADD CONSTRAINT pk_concepts PRIMARY KEY (id);

-- UK: código de negocio
CREATE UNIQUE INDEX uk_concepts_code ON concepts(code);

-- UK modos únicos (un concepto por modo en el catálogo global)
CREATE UNIQUE INDEX uk_concepts_unique_mode ON concepts(mode_code)
    WHERE mode_code IN (3, 4, 10, 13, 14, 15, 19, 20, 35, 50, 51, 55, 70, 71, 72, 73, 74, 75);

-- PK compuesta overrides
ALTER TABLE concepts_overrides
    ADD CONSTRAINT pk_concepts_overrides PRIMARY KEY (concepts_id, company_id);

-- FK indexes sobre concepts
CREATE INDEX ix_concepts_mode_3_concept_grouping_id ON concepts(mode_3_concept_grouping_id);
CREATE INDEX ix_concepts_mode_7_concept_grouping_id ON concepts(mode_7_concept_grouping_id);
CREATE INDEX ix_concepts_mode_16_concept_grouping_id ON concepts(mode_16_concept_grouping_id);
CREATE INDEX ix_concepts_interest_concept_id ON concepts(interest_concept_id);
CREATE INDEX ix_concepts_created_by_user_id ON concepts(created_by_user_id);

-- FK index sobre overrides
CREATE INDEX ix_concepts_overrides_company_id ON concepts_overrides(company_id);
```

---

### 1. Vista de Lista

La vista de lista muestra los conceptos globales. El administrador global ve todos los conceptos con su estado base. Los usuarios con contexto de empresa ven los conceptos filtrados por el override de `IsActive` de su empresa.

**Columnas de la lista:**
- Código (`code`)
- Nombre (`name`)
- Naturaleza (`nature_type`)
- Modo (`mode_code`)
- Abreviatura (`abbreviation`)
- Estado (`is_active` — con indicador visual de override si aplica)

**Ordenamiento por defecto:** `code` ascendente.

---

### 2. Búsqueda y Filtros

| Filtro | Campo | Tipo |
|---|---|---|
| Búsqueda libre | `code`, `name`, `abbreviation` | Texto parcial |
| Naturaleza | `nature_type` | Select (Devengo / Deducción) |
| Modo | `mode_code` | Select (todos los valores del enum) |
| Estado | `is_active` | Toggle (Activo / Inactivo / Todos) |

---

### 3. Comportamiento del Formulario (Creación vs Edición)

**Creación:**
- Valores por defecto: `mode_code = TimeNotWorked (0)`, `nature_type = Earning (1)`, `is_active = true`.
- El formulario de creación muestra los campos del modo seleccionado (modo 0 + naturaleza devengo inicialmente).
- Al cambiar `mode_code` o `nature_type`, el formulario adapta los campos visibles dinámicamente.
- `is_base_mode_0` se calcula automáticamente — no aparece en el formulario.

**Edición:**
- Todos los campos son editables (requieren permiso `update_global`).
- Si el concepto está referenciado en movimientos activos de nómina, los campos de configuración críticos no pueden modificarse. El sistema muestra error específico por referencia.
- El formulario adapta los campos según el modo actual del concepto.

---

### 4. Sección: Datos Generales

Campos siempre visibles, independientes del modo:

| Campo | Tipo de control | Obligatorio |
|---|---|---|
| `code` | TextInput | Sí |
| `name` | TextInput | Sí |
| `abbreviation` | TextInput | No |
| `nature_type` | SelectBar (Devengo / Deducción) | Sí |
| `mode_code` | Select (enum) | Sí |
| `description` | TextArea | No |

---

### 5. Sección: Configuración por Modo

El formulario muestra dinámicamente los campos específicos del modo seleccionado. La visibilidad cambia al cambiar `mode_code` o `nature_type`.

**Modos con campos específicos:**
- Modo 0 (TimeNotWorked): campos TNL, clase incapacidad, meses promedio IBC, luto/paternidad
- Modo 3 (TransportSubsidy): agrupación M3 (obligatoria), indicador proporcional
- Modo 5 (Piecework): valor unitario de destajo
- Modo 6 (HealthInsurer): modalidad de salud
- Modo 7 (Installments): tipo cuota, periodicidad, topes, valor fijo/genérico, agrupación proporcional
- Modo 8 (Loans): campos de amortización préstamos
- Modo 9 (Interest): porcentaje intereses, concepto intereses (filtrado modo 9)
- Modo 10 (LegalBonus): indicador básico M1, porcentaje básico M1
- Modo 13 (PaidSeverance): campos cesantías
- Modo 14 (SeveranceInterest): campos intereses cesantías
- Modo 16 (PensionFund): modalidad pensión, agrupación M16 (para modalidades específicas)
- Modo 19 (Indemnification): campos indemnización
- Modo 20 (Vacation): conceptos vacaciones compensada, adicional, no hábil, bonificación despido
- Modo 51 (PesoAdjustment): valor ajuste a pesos
- Modo 55 (Absence): indicador valorizar ausentismo
- Modo 60 (FlexComp): tipo producto, forma pago, afecta cupo, bono canasta
- Modo 99 (Others): campos genéricos

---

### 6. Sección: Equivalencias Contables

Panel separado para la configuración de cuentas contables y equivalencias de causación. Requiere acceso al componente `ConceptosPrincipal` (equivalente al legacy).

---

## Sistema de Permisos (RBAC)

> **Referencia:** La implementación de permisos sigue el estándar definido en **Access Manager**.

| Permiso | Código | Descripción |
|---|---|---|
| Consultar | `payroll.concepts.read` | Ver lista y detalle de conceptos |
| Crear | `payroll.concepts.create` | Crear nuevos conceptos |
| Actualizar | `payroll.concepts.update` | Modificar campos editables de conceptos |
| Actualizar Global | `payroll.concepts.update_global` | Modificar campos estructurales globales. Restringido a administradores |
| Cambiar Estado | `payroll.concepts.change_status` | Activar o inactivar conceptos |
| Eliminar | `payroll.concepts.delete` | Reservado — el ciclo de vida usa Activo/Inactivo |
| Asignar | `payroll.concepts.assign` | Asignar/desasignar conceptos a compañías (gestionar overrides) |

---

## NOTAS IMPORTANTES

- **Tipo de Maestro:** Global (con overrides por compañía)
- **CAMBIO de versión anterior:** Este módulo cambió de `Universal` a `Global` para soportar el override de `IsActive` por empresa.
- **Campo calculado `is_base_mode_0`:** No editable en UI. Se establece automáticamente: `is_base_mode_0 = (mode_code == 0)`. La lógica de cálculo debe ejecutarse en el command handler de Create/Update.
- **Enum con valor no consecutivo:** `ConceptsTimeNotWorkedClassEnum` tiene valores 0 y **2** (sin valor 1). Preservar los valores numéricos exactos en PostgreSQL.
- **Modos únicos:** Los modos listados en el índice parcial `uk_concepts_unique_mode` solo admiten UN concepto en todo el catálogo global.
- **RBAC prefix correcto:** `payroll.concepts.*` (no `nomina.concepts.*`).
- **Campo `is_base_mode_0` en UI:** No debe mostrarse en el formulario de edición — es un indicador interno calculado por el sistema.
- **Archivos adjuntos (`AttachmentID`):** Se gestiona mediante componente especializado, no LookupField.
- **Proyección `concepts_prj`:** Ya existe en `entidades-proyectadas.md` v1.5. El servicio `payroll` publica eventos `payroll.concept.created/updated` para mantener la proyección sincronizada en `payment-payroll`.

---

# Criterios de Aceptación

## Creación de Conceptos

**AC-001 — Crear concepto básico (modo libre)**
Dado un usuario con permiso `payroll.concepts.create`
Cuando crea un concepto con código único, nombre, modo y naturaleza válidos
Entonces el sistema crea el concepto con `is_base_mode_0` calculado automáticamente (true solo si modo = 0) y retorna HTTP 201.

**AC-002 — Código único obligatorio**
Dado un usuario con permiso `payroll.concepts.create`
Cuando intenta crear un concepto con un código ya existente en el catálogo
Entonces el sistema rechaza la operación con error de unicidad en el campo `code`.

**AC-003 — Modo único — un concepto por modo**
Dado que ya existe un concepto con modo `TransportSubsidy (3)` en el catálogo
Cuando un usuario intenta crear otro concepto con el mismo modo
Entonces el sistema rechaza la operación indicando que ese modo ya tiene un concepto asignado.

**AC-004 — Restricción naturaleza/modo devengo**
Dado un usuario creando un concepto
Cuando selecciona modo `LegalBonus (10)` con naturaleza `Deduction`
Entonces el sistema rechaza la operación indicando que ese modo requiere naturaleza `Earning`.

**AC-005 — Restricción naturaleza/modo deducción**
Dado un usuario creando un concepto
Cuando selecciona modo `HealthInsurer (6)` con naturaleza `Earning`
Entonces el sistema rechaza la operación indicando que ese modo requiere naturaleza `Deduction`.

**AC-006 — Modo 3 — agrupación obligatoria**
Dado un usuario creando un concepto con modo `TransportSubsidy (3)`
Cuando no selecciona una agrupación en `mode_3_concept_grouping_id`
Entonces el sistema rechaza la operación indicando que la agrupación es obligatoria para este modo.

**AC-007 — Modo 60 — unicidad por tipo de producto**
Dado que ya existe un concepto modo `FlexComp (60)` con tipo `EmployeePension`
Cuando se intenta crear otro concepto con el mismo modo y tipo de producto
Entonces el sistema rechaza la operación.

**AC-008 — Modo 6 — unicidad por modalidad de salud**
Dado que ya existe un concepto modo `HealthInsurer (6)` con modalidad `Mandatory`
Cuando se intenta crear otro concepto con el mismo modo y modalidad
Entonces el sistema rechaza la operación.

**AC-009 — Modo 16 — unicidad por modalidad de pensión**
Dado que ya existe un concepto modo `PensionFund (16)` con modalidad `Mandatory`
Cuando se intenta crear otro concepto con el mismo modo y modalidad
Entonces el sistema rechaza la operación.

## Modificación de Conceptos

**AC-010 — Modificar campos no críticos sin restricción**
Dado un concepto existente referenciado en movimientos activos
Cuando un usuario con `payroll.concepts.update_global` modifica solo el campo `name` (sin cambiar modo, naturaleza ni otros campos críticos)
Entonces el sistema aplica el cambio sin validar referencias.

**AC-011 — Bloquear modificación de campos críticos si hay referencias activas**
Dado un concepto existente referenciado en `E77542_ParametrosNomina` (campo `RowidCptoRgoNoct`)
Cuando un usuario modifica el campo `mode_code` del concepto
Entonces el sistema rechaza la operación con mensaje indicando la referencia activa en ParametrosNomina.

**AC-012 — Campos críticos: lista de campos vigilados**
Dado un concepto existente con referencias activas en movimientos
Cuando un usuario modifica cualquiera de los campos vigilados (mode_code, nature_type, time_not_worked_class, is_base_mode_0, is_activity, is_base_mode_5, health_modality, fixed_installment, period_installment, max_cap, mode_7_concept_grouping_id, installment_type, proportional_installment, pension_modality, flex_comp_product_type, flex_comp_payment_method, is_flex_comp_affects_installment, is_housing_savings)
Entonces el sistema valida referencias activas en las 35 entidades configuradas antes de permitir la modificación.

## Gestión de Overrides por Empresa

**AC-013 — Activar concepto por empresa**
Dado un concepto global con `is_active = true` (base) que tiene override `is_active = false` para la empresa A
Cuando un usuario con `payroll.concepts.assign` activa el concepto para la empresa A
Entonces el sistema actualiza el override `is_active = true` en `concepts_overrides` para esa empresa.

**AC-014 — Desactivar concepto por empresa**
Dado un concepto global activo
Cuando un usuario con `payroll.concepts.assign` desactiva el concepto para la empresa B
Entonces el sistema crea/actualiza el registro en `concepts_overrides` con `is_active = false` para la empresa B, sin afectar otras empresas.

**AC-015 — Vista de lista filtrada por empresa**
Dado un usuario de la empresa C consultando la lista de conceptos
Cuando realiza la consulta con contexto de empresa C
Entonces el sistema retorna solo los conceptos donde `is_active = true` (resolviendo override: si existe override para C usa ese valor, si no usa el valor base global).

## Campo Calculado

**AC-016 — is_base_mode_0 calculado automáticamente**
Dado un usuario creando o actualizando un concepto
Cuando establece `mode_code = TimeNotWorked (0)`
Entonces el sistema establece `is_base_mode_0 = true` automáticamente.

Dado un usuario creando o actualizando un concepto
Cuando establece cualquier `mode_code` diferente de `TimeNotWorked (0)`
Entonces el sistema establece `is_base_mode_0 = false` automáticamente.

## Modo 7 — Consistencia de Agrupación Proporcional

**AC-017 — Consistencia IndPropAgrupacion**
Dado un concepto modo `Installments (7)`
Cuando `is_proportional_grouping = true` y `proportional_concept_grouping_id = null`
Entonces el sistema rechaza la operación.

Cuando `is_proportional_grouping = false` y `proportional_concept_grouping_id` tiene valor
Entonces el sistema rechaza la operación.

## Valores No Negativos

**AC-018 — Campos decimales no negativos**
Dado un usuario modificando un concepto
Cuando establece un valor negativo en cualquiera de: `base_mode_0_percentage`, `base_mode_1_percentage`, `unit_piecework_amount`, `interest_percentage`, `employer_paid_disability_percentage`, `company_complement_liquidation_percentage`, `generic_installment_percentage`, `exclude_installment_amount`, `fixed_installment_amount`
Entonces el sistema rechaza la operación con error de validación en el campo afectado.
