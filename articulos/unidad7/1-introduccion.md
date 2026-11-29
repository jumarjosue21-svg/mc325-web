> **Resumen.** Este artículo introduce el comportamiento mecánico de las vigas de sección variable, donde la rigidez a la flexión $EI(x)$ cambia a lo largo del eje longitudinal. Se explica por qué el esfuerzo normal máximo deja de coincidir necesariamente con la sección de momento flector máximo y se presentan tablas de referencia con leyes de variación de inercia $I(x)$ y módulo resistente $S(x)$ para las secciones transversales más habituales en ingeniería.

## 1. Fundamentos de las vigas de sección variable

En las vigas prismáticas tradicionales la rigidez a la flexión $EI$ es constante y las deflexiones se obtienen integrando en forma cerrada las relaciones diferenciales de la viga. Sin embargo, en estructuras reales (puentes de canto variable, brazos en voladizo, ejes escalonados o troncocónicos) se busca optimizar el peso colocando más material en las zonas de mayor solicitación.

Cuando la sección cambia a lo largo del eje, $I = I(x)$, ocurren dos fenómenos fundamentales que distinguen su análisis del de una viga prismática:

1. **Curvatura no proporcional al momento:** El cociente $M(x)/EI(x)$ (momento reducido) deja de ser un polinomio simple y su doble integración rara vez admite una expresión analítica elemental, por lo que suele resolverse integrando punto a punto de forma numérica o gráfica.
2. **Desplazamiento de la sección crítica:** En una viga prismática el esfuerzo normal máximo ocurre siempre donde $\vert{}M(x)\vert{}$ es máximo. En una viga de sección variable, como $\sigma(x) = M(x)/S(x)$, una reducción rápida del módulo resistente $S(x)$ puede hacer que el esfuerzo máximo aparezca en una sección intermedia más delgada, lejos del apoyo o del centro del claro.

> **Comentario técnico.** En diseño estructural, aligerar una viga reduciendo su sección hacia los extremos penaliza mucho más la **rigidez** (giros y deflexiones, gobernados por $I(x)$) que la **resistencia** (esfuerzos normales, gobernados por $S(x)$). Esto se debe a que la inercia depende de una potencia mayor de la dimensión transversal que el módulo resistente.

## 2. Variación geométrica de inercia $I(x)$ y módulo resistente $S(x)$

Para evaluar tanto la curvatura $\kappa(x) = M(x)/[EI(x)]$ como el esfuerzo normal máximo $\sigma(x) = M(x)/S(x)$ en cualquier sección transversal, es indispensable identificar cómo escalan $I(x)$ y $S(x) = I(x)/c(x)$ según la geometría de la viga.

**Tabla 1:** Momento de inercia $I(x)$ y módulo resistente $S(x)$ según el tipo de sección

| Tipo de sección transversal | Momento de inercia $I(x)$ | Módulo resistente $S(x) = I(x)/c(x)$ | Ley de variación si la dimensión es lineal ($\propto x$) |
|---|---|---|---|
| **Rectangular** (ancho $b$ constante, altura $h(x)$) | $\dfrac{b\,h(x)^3}{12}$ | $\dfrac{b\,h(x)^2}{6}$ | $I \propto x^3$, $\quad S \propto x^2$ |
| **Rectangular** (altura $h$ constante, ancho $b(x)$) | $\dfrac{b(x)\,h^3}{12}$ | $\dfrac{b(x)\,h^2}{6}$ | $I \propto x$, $\quad S \propto x$ |
| **Circular maciza** de diámetro $d(x)$ | $\dfrac{\pi\,d(x)^4}{64}$ | $\dfrac{\pi\,d(x)^3}{32}$ | $I \propto x^4$, $\quad S \propto x^3$ |
| **Circular maciza** de radio $r(x)$ | $\dfrac{\pi\,r(x)^4}{4}$ | $\dfrac{\pi\,r(x)^3}{4}$ | $I \propto x^4$, $\quad S \propto x^3$ |
| **Tubular circular** (diámetros $D(x)$ y $d(x)$) | $\dfrac{\pi\,[D(x)^4 - d(x)^4]}{64}$ | $\dfrac{\pi\,[D(x)^4 - d(x)^4]}{32\,D(x)}$ | Si $d/D = k$ constante: $I \propto x^4$, $S \propto x^3$ |
| **Perfil I o cajón delgado** (alas de área $A_f$, peralte $h(x)$) | $\approx \dfrac{A_f\,h(x)^2}{2}$ | $\approx A_f\,h(x)$ | $I \propto x^2$, $\quad S \propto x$ |
| **Escalonada por tramos** | $I_1, I_2, \dots, I_k$ | $S_1, S_2, \dots, S_k$ | Constante por subintervalos |

> **Comentario sobre sensibilidad geométrica.** Los exponentes 3 y 4 hacen que la rigidez cambie con extrema rapidez: en una viga troncocónica cuyo diámetro se duplica de un extremo a otro, la inercia aumenta $2^4 = 16$ veces y el módulo resistente aumenta $2^3 = 8$ veces. Por ello, omitir o simplificar mal un exponente durante el cálculo altera drásticamente tanto la ubicación del esfuerzo máximo como la flecha final.

## 3. Comparación entre viga prismática y viga de sección variable

La Tabla 2 sintetiza las diferencias operativas al plantear el análisis de flexión en ambos tipos de elementos bajo las hipótesis de Euler–Bernoulli.

**Tabla 2:** Diferencias clave en el análisis por flexión

| Aspecto del análisis | Viga prismática ($EI = \text{cte.}$) | Viga de sección variable ($EI = EI(x)$) |
|---|---|---|
| **Ecuación de curvatura** | $\dfrac{d^2w}{dx^2} = \dfrac{M(x)}{EI}$ | $\dfrac{d^2w}{dx^2} = \dfrac{M(x)}{EI(x)}$ |
| **Integración de $\theta$ y $w$** | Polinomios directos en forma cerrada | Funciones racionales/logarítmicas o integración numérica/gráfica |
| **Ubicación de $\sigma_{\max}$** | Donde $\vert{}M(x)\vert{}$ es máximo | Donde el cociente $\vert{}M(x)\vert{}/S(x)$ alcanza su máximo ($d\sigma/dx = 0$) |
| **Analogía de viga conjugada** | Carga ficticia proporcional a $M(x)$ | Carga ficticia igual al diagrama de momentos reducidos $M(x)/EI(x)$ |