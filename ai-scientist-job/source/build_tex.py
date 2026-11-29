"""Generate the Beamer (XeLaTeX) version of the deck from content.json — navy & gold, icon-rich."""
import json, math, pathlib

HERE = pathlib.Path(__file__).parent
D = json.load(open(HERE / "content.json", encoding="utf8"))
m = D["meta"]

def e(t):
    t = str(t)
    for a, b in [("\\", r"\textbackslash{}"), ("&", r"\&"), ("%", r"\%"), ("$", r"\$"), ("#", r"\#"),
                 ("_", r"\_"), ("~", r"\textasciitilde{}"), ("₹", "INR~"), ("\u201C", "``")]:
        t = t.replace(a, b)
    return t

PRE = r"""% AlgoProfessor - The AI Scientist Job 2026
% Compile with XeLaTeX (twice):  xelatex AlgoProfessor_AI_Scientist_2026.tex
% Needs the folder icons/ and logo_orig.png next to this file.
\documentclass[aspectratio=169,11pt,xcolor=table]{beamer}
\usepackage{fontspec}
\setsansfont{Carlito}            % metric-compatible with Calibri
\newfontfamily\headfont{Caladea}  % metric-compatible with Cambria
\usepackage{graphicx,tikz,tabularx,array}
\usepackage[most]{tcolorbox}
\usetikzlibrary{calc,arrows.meta,shapes.geometric}
\graphicspath{{icons/}}

\definecolor{navy}{HTML}{0B1F3A}\definecolor{navy2}{HTML}{1C3A63}
\definecolor{gold}{HTML}{C9A227}\definecolor{dgold}{HTML}{8A6D12}
\definecolor{pale}{HTML}{F3F5F9}\definecolor{palegold}{HTML}{F4ECD2}
\definecolor{muted}{HTML}{5A6B85}

\setbeamertemplate{navigation symbols}{}
\setbeamercolor{normal text}{fg=navy}
\setbeamerfont{frametitle}{size=\Large,series=\bfseries}
\setbeamertemplate{frametitle}{\vspace*{0.15cm}\begin{center}{\headfont\usebeamerfont{frametitle}\color{navy}\insertframetitle}\end{center}\vspace*{-0.2cm}}
\setbeamertemplate{itemize item}{\color{gold}\raisebox{0.15ex}{\scriptsize$\bullet$}}
\setbeamertemplate{enumerate item}{\color{dgold}\insertenumlabel.}
\setbeamertemplate{footline}{\hspace{0.6cm}{\tiny\color{muted}__FOOTER__}\hfill{\tiny\color{dgold}\insertframenumber}\hspace{0.6cm}\vspace{0.25cm}}
% logo on every slide (white badge so it also reads on navy slides)
\setbeamertemplate{background}{\begin{tikzpicture}[remember picture,overlay]
  \node[anchor=north east,fill=white,rounded corners=1.5mm,inner sep=1mm] at ($(current page.north east)+(-0.35,-0.2)$) {\includegraphics[height=0.95cm]{logo_orig.png}};
\end{tikzpicture}}
\hyphenpenalty=10000 \exhyphenpenalty=10000
\newcolumntype{L}[1]{>{\raggedright\arraybackslash}m{#1}}
\renewcommand\tabularxcolumn[1]{m{#1}}

% icon discs: \icN = navy disc + gold icon, \icG = gold disc + navy icon
\newcommand{\icN}[2][0.9cm]{\tikz[baseline=(c.center)]{\node[circle,fill=navy,minimum size=#1,inner sep=0](c){};\node at (c){\includegraphics[width=0.52\dimexpr#1\relax]{#2_g.png}};}}
\newcommand{\icG}[2][0.9cm]{\tikz[baseline=(c.center)]{\node[circle,fill=gold,minimum size=#1,inner sep=0](c){};\node at (c){\includegraphics[width=0.52\dimexpr#1\relax]{#2_n.png}};}}
\newcommand{\icR}[2][2.4cm]{\tikz[baseline=(c.center)]{\node[circle,fill=navy,draw=gold,line width=1.5pt,minimum size=#1,inner sep=0](c){};\node at (c){\includegraphics[width=0.52\dimexpr#1\relax]{#2_g.png}};}}
\newcommand{\numc}[2][0.5cm]{\tikz[baseline=(n.base)]\node[circle,fill=gold,text=navy,minimum size=#1,inner sep=0pt,font=\headfont\bfseries\scriptsize](n){#2};}
\newcommand{\hd}[1]{{\headfont\bfseries #1}}
\newcommand{\arr}{\tikz[baseline=-0.6ex]\draw[gold,line width=1.2pt,-{Triangle[length=2mm]}](0,0)--(0.45,0);}
\tcbset{card/.style={enhanced,halign=flush left,colback=pale,colframe=pale,arc=2mm,boxrule=0pt,left=2.5mm,right=2.5mm,top=2mm,bottom=2mm},
        dcard/.style={card,colback=navy,colframe=navy,coltext=white}}

\title{__TITLE__}\author{__AUTHOR__}
\begin{document}
"""

out = [PRE.replace("__FOOTER__", e(m["footer"])).replace("__TITLE__", e(m["title"])).replace("__AUTHOR__", e(m["author"]))]
W = out.append

def items(lst, size=r"\small", color=None, sep="0.35em"):
    c = f"\\setbeamercolor{{itemize/enumerate body}}{{fg={color}}}\\color{{{color}}}" if color else ""
    return f"{{{size}{c}\\begin{{itemize}}\\setlength\\itemsep{{{sep}}}\n" + "".join(f"\\item {e(i)}\n" for i in lst) + "\\end{itemize}}"

def frame(t, opt=""): W(f"\\begin{{frame}}{opt}\\frametitle{{{e(t)}}}\n")
def endf(): W("\\end{frame}\n\n")
def dark_begin(nologo=False):
    W(r"{\setbeamercolor{background canvas}{bg=navy}\setbeamertemplate{footline}{}" + (r"\setbeamertemplate{background}{}" if nologo else "") + "\n\\begin{frame}[plain]\n")
def dark_end(): W("\\end{frame}}\n\n")
def raster(cols, extra=""): return f"\\begin{{tcbraster}}[raster columns={cols},raster equal height,raster column skip=2.5mm,raster row skip=2.5mm{extra}]\n"

for d in D["slides"]:
    t = d["type"]
    if t == "title":
        dark_begin(True)
        W(r"""\begin{tikzpicture}[remember picture,overlay]
\node[anchor=north west,fill=white,draw=gold,rounded corners=2mm,inner sep=1.5mm] at ($(current page.north west)+(0.9,-0.5)$) {\includegraphics[height=2.1cm]{logo_orig.png}};
\coordinate (O) at ($(current page.center)+(4.2,-0.2)$);
\draw[gold,dashed,line width=0.8pt] (O) circle (2.3cm);
\node at (O) {\icR[2.2cm]{FaBrain}};
\node[text=gold,font=\bfseries\footnotesize] at ($(O)+(0,-1.45)$) {AI Scientist};
""")
        for i, n in enumerate(["FaDatabase", "FaFlask", "FaRobot", "FaChartLine", "FaRocket", "FaShieldHalved"]):
            a = 90 - i * 60
            W(f"\\node at ($(O)+({a}:2.3cm)$) {{\\icG[0.85cm]{{{n}}}}};\n")
        W(r"\node[anchor=north west,align=left,text width=8cm] at ($(current page.north west)+(0.9,-3.1)$) {" +
          f"{{\\color{{white}}\\headfont\\bfseries\\fontsize{{34}}{{38}}\\selectfont {e(m['title'])}}}\\\\[0.25cm]" +
          f"{{\\color{{gold}}\\headfont\\large {e(m['subtitle'])}}}\\\\[0.2cm]" +
          f"{{\\color{{pale}}\\itshape\\small {e(m['tagline'])}}}\\\\[0.7cm]" +
          f"{{\\color{{white}}\\small\\bfseries {e(m['author'])}}}\\\\{{\\color{{white}}\\small {e(m['role'])}}}\\\\{{\\color{{white}}\\small {e(m['date'])}}}" +
          "};\n\\end{tikzpicture}\n")
        dark_end()
    elif t == "agenda":
        frame(d["title"]); W(raster(2, ",raster equal height=rows"))
        for n, h, s, ic in d["items"]:
            W(f"\\begin{{tcolorbox}}[card]\\begin{{tabular}}{{@{{}}L{{1.2cm}}@{{}}L{{5.2cm}}@{{}}}}\\icN[1cm]{{{ic}}} & {{\\scriptsize\\bfseries\\color{{dgold}}{n}}}\\newline\\hd{{\\large {e(h)}}}\\newline{{\\footnotesize\\color{{muted}}{e(s)}}}\\end{{tabular}}\\end{{tcolorbox}}\n")
        W("\\end{tcbraster}\n"); endf()
    elif t == "section":
        W(f"\\section{{{e(d['title'])}}}\n"); dark_begin()
        W(r"\vfill\begin{columns}[c]\begin{column}{0.27\textwidth}\centering" + f"\\icR[3cm]{{{d['icon']}}}" +
          r"\end{column}\begin{column}{0.68\textwidth}" +
          f"{{\\color{{gold}}\\bfseries\\small P\\,A\\,R\\,T~~{d['num']}}}\\\\[0.2cm]{{\\color{{white}}\\headfont\\bfseries\\fontsize{{28}}{{32}}\\selectfont {e(d['title'])}}}\\\\[0.3cm]{{\\color{{gold}}\\itshape\\large {e(d['sub'])}}}" +
          r"\end{column}\end{columns}\vfill" + "\n"); dark_end()
    elif t == "definition":
        frame(d["title"])
        W(f"\\begin{{tcolorbox}}[dcard,left=5mm,right=5mm]{{\\color{{gold}}\\headfont\\fontsize{{26}}{{16}}\\selectfont \\textquotedblleft}}\\headfont\\itshape\\small {e(d['quote'])}\\end{{tcolorbox}}\n")
        W(raster(4, ",halign=center"))
        for i, (h, b, ic) in enumerate(d["pillars"]):
            W(f"\\begin{{tcolorbox}}[card,halign=center]\\icN[0.9cm]{{{ic}}}\\\\[0.1cm]\\hd{{{e(h)}}}\\\\[0.05cm]{{\\scriptsize\\color{{navy2}}{e(b)}}}\\end{{tcolorbox}}\n")
        W("\\end{tcbraster}\n"); endf()
    elif t == "grid":
        frame(d["title"]); cols = d["cols"]; W(raster(cols))
        hs, bs = (r"\small", r"\scriptsize") if cols > 3 else (r"\normalsize", r"\small")
        for h, b, ic in d["cards"]:
            W(f"\\begin{{tcolorbox}}[card]\\begin{{tabular}}{{@{{}}L{{1.05cm}}@{{}}L{{{2.0 if cols > 3 else 3.0}cm}}@{{}}}}\\icN[0.9cm]{{{ic}}} & \\hd{{{hs} {e(h)}}}\\end{{tabular}}\\\\[0.15cm]{{{bs}\\color{{navy2}}{e(b)}}}\\end{{tcolorbox}}\n")
        W("\\end{tcbraster}\n")
        if d.get("note"): W(f"\\vspace{{0.1cm}}{{\\footnotesize\\itshape\\color{{dgold}}{e(d['note'])}}}\n")
        endf()
    elif t == "flow":
        frame(d["title"])
        W(f"\\centering{{\\small\\itshape\\color{{dgold}}{e(d['intro'])}}}\\par\\vspace{{0.15cm}}\n")
        W(r"\begin{tikzpicture}" + "\n"); n = len(d["steps"]); sp = 2.45
        for i, (h, b, ic) in enumerate(d["steps"]):
            x = i * sp; mac = "icG" if i % 2 else "icN"
            W(f"\\node[fill=pale,rounded corners=2mm,text width=2.1cm,align=center,minimum height=2.6cm,anchor=north,inner sep=1.5mm] at ({x},-0.65) {{\\vspace{{0.45cm}}\\hd{{\\small {i+1}. {e(h)}}}\\\\[0.1cm]{{\\scriptsize\\color{{navy2}}{e(b)}}}}};\n")
            W(f"\\node at ({x},0) {{\\{mac}[1.05cm]{{{ic}}}}};\n")
            if i < n - 1: W(f"\\draw[gold,line width=1.2pt,-{{Triangle[length=2mm]}}] ({x+0.6},0) -- ({x+sp-0.6},0);\n")
        W(r"\end{tikzpicture}\par\vspace{0.25cm}" + "\n")
        W(f"\\begin{{tcolorbox}}[dcard,halign=center,top=1.5mm,bottom=1.5mm]{{\\color{{gold}}\\small\\bfseries {e(d['outcome'])}}}\\end{{tcolorbox}}\n"); endf()
    elif t == "cards":
        frame(d["title"]); W(raster(len(d["cards"]), ",halign=center"))
        for h, p, who, when, ic in d["cards"]:
            W(f"\\begin{{tcolorbox}}[card,halign=center]\\icN[1.2cm]{{{ic}}}\\\\[0.2cm]\\hd{{\\small {e(h)}}}\\\\[0.1cm]{{\\scriptsize\\color{{navy2}}{e(p)}}}\\\\[0.25cm]"
              f"\\colorbox{{white}}{{\\parbox{{2.15cm}}{{\\centering\\scriptsize\\textcolor{{dgold}}{{\\bfseries Who:}} {e(who)}}}}}\\\\[0.1cm]"
              f"\\colorbox{{palegold}}{{\\parbox{{2.15cm}}{{\\centering\\scriptsize\\textcolor{{dgold}}{{\\bfseries When:}} {e(when)}}}}}\\end{{tcolorbox}}\n")
        W("\\end{tcbraster}\n"); endf()
    elif t == "roles":
        frame(d["title"]); W(raster(4))
        for i, (r, q, o, ms, ic) in enumerate(d["roles"]):
            hi = i == 3; sty = "dcard" if hi else "card"; lab = "gold" if hi else "dgold"; txt = "white" if hi else "navy"
            mac = "icG" if hi else "icN"
            body = "".join(f"{{\\tiny\\bfseries\\color{{{lab}}}{k}}}\\\\{{\\scriptsize\\color{{{txt}}}{e(v)}}}\\\\[0.1cm]" for k, v in [("CORE QUESTION", q), ("MAIN OUTPUT", o), ("MEASURED BY", ms)])
            W(f"\\begin{{tcolorbox}}[{sty}]\\centering\\{mac}[1.1cm]{{{ic}}}\\\\[0.1cm]{{\\color{{{'gold' if hi else 'navy'}}}\\hd{{\\large {e(r)}}}}}\\\\[0.2cm]\\raggedright {body}\\end{{tcolorbox}}\n")
        W("\\end{tcbraster}\n"); endf()
    elif t == "scenario":
        frame(d["title"], "[shrink=9]")
        W(f"\\tikz[baseline=(c.base)]\\node[fill=gold,rounded corners=2.5mm,text=navy,font=\\scriptsize\\bfseries,inner xsep=2.5mm](c){{\\includegraphics[height=0.3cm]{{{d['icon']}_n.png}}~SCENARIO {d['num']} \\,$\\cdot$\\, {e(d['domain']).upper()}}};\\hspace{{3mm}}{{\\scriptsize\\itshape\\color{{muted}}Tools: {e(d['tools'])}}}\\par\\vspace{{0.12cm}}\n")
        labels = ["INPUT", "AI MODEL", "OUTPUT", "IMPACT"]
        cells = []
        for i, (ic, lab) in enumerate(d["pipe"]):
            mac = "icG" if i == 1 else "icN"
            cells.append(f"\\{mac}[0.7cm]{{{ic}}} & {{\\tiny\\bfseries\\color{{dgold}}{labels[i]}}}\\newline{{\\scriptsize\\bfseries {e(lab)}}}")
        spec = "@{}" + "L{0.8cm}L{1.95cm}c" * 3 + "L{0.8cm}L{1.95cm}" + "@{}"
        W(r"\begin{tcolorbox}[card,top=1mm,bottom=1mm]\setlength\tabcolsep{2pt}\begin{tabular}{" + spec + "}\n" +
          " & \\arr & ".join(cells) + "\n\\end{tabular}\\end{tcolorbox}\\vspace{-0.1cm}\n")
        W(r"\begin{columns}[T,totalwidth=\textwidth]\begin{column}{0.235\textwidth}" + "\n")
        W(f"\\begin{{tcolorbox}}[dcard,height=3.55cm,left=2mm,right=2mm]{{\\color{{gold}}\\hd{{The situation}}}}\\\\[0.1cm]{{\\scriptsize {e(d['situation'])}}}\\end{{tcolorbox}}\n")
        W(r"\end{column}\begin{column}{0.45\textwidth}\hd{\small What the AI Scientist does}\\[0.08cm]" + "\n")
        W(r"\renewcommand{\arraystretch}{1.15}\begin{tabular}{@{}c@{\hspace{2mm}}>{\raggedright\arraybackslash}p{6.1cm}@{}}" + "\n")
        for i, a in enumerate(d["actions"], 1):
            W(f"\\numc{{{i}}} & {{\\scriptsize {e(a)}}}\\\\[0.05cm]\n")
        W(r"\end{tabular}\end{column}\begin{column}{0.27\textwidth}" + "\n")
        W(f"\\begin{{tcolorbox}}[card,left=2mm,right=2mm,top=1mm,bottom=0mm]\\hd{{\\small Deliverables}}\\vspace{{-0.15cm}}{items(d['deliverables'], chr(92)+'scriptsize', None, '0em')}\\end{{tcolorbox}}\\vspace{{-0.5mm}}\n")
        W(f"\\begin{{tcolorbox}}[card,colback=palegold,colframe=palegold,left=2mm,right=2mm,top=1mm,bottom=0mm]{{\\color{{dgold}}\\hd{{\\small Success measured by}}}}\\vspace{{-0.15cm}}{items(d['measures'], chr(92)+'scriptsize', None, '0em')}\\end{{tcolorbox}}\n")
        W(r"\end{column}\end{columns}" + "\n"); endf()
    elif t == "day":
        frame(d["title"])
        W(r"\begin{columns}[T]\begin{column}{0.6\textwidth}\renewcommand{\arraystretch}{1.1}\begin{tabular}{@{}c@{\hspace{2mm}}l@{\hspace{2mm}}L{6.3cm}@{}}" + "\n")
        for i, (tm, act, ic) in enumerate(d["slots"]):
            mac = "icG" if i % 2 else "icN"
            W(f"\\{mac}[0.55cm]{{{ic}}} & \\tikz[baseline=(b.base)]\\node[fill=navy,text=gold,rounded corners=1mm,font=\\bfseries\\scriptsize](b){{{tm}}}; & {{\\footnotesize {e(act)}}}\\\\\n")
        W(r"\end{tabular}\end{column}\begin{column}{0.36\textwidth}\begin{tcolorbox}[card,halign=center]\hd{Where the time goes}\\[0.2cm]\begin{tikzpicture}" + "\n")
        parts = [("Experiments", 40, "navy"), ("Data", 20, "gold"), ("Reading", 15, "navy2"), ("Writing", 15, "dgold"), ("Meetings", 10, "muted")]
        a = 90
        for name, v, c in parts:
            b = a - v * 3.6
            W(f"\\fill[{c}] (0,0) -- ({a}:1.6) arc ({a}:{b}:1.6) -- cycle;\\node[white,font=\\scriptsize\\bfseries] at ({(a+b)/2}:1.27) {{{v}\\%}};\n"); a = b
        W(r"\fill[pale] (0,0) circle (0.9);\end{tikzpicture}\\[0.15cm]{\scriptsize " + " \\quad ".join(f"\\textcolor{{{c}}}{{\\rule{{2mm}}{{2mm}}}}~{n}" for n, v, c in parts) + r"}\end{tcolorbox}\end{column}\end{columns}" + "\n"); endf()
    elif t == "week":
        frame(d["title"]); W(r"\centering\begin{tikzpicture}" + "\n"); sp = 2.9
        for i, (dy, f, desc, outp, ic) in enumerate(d["days"]):
            x = i * sp
            W(f"\\node[fill=pale,rounded corners=2mm,text width=2.5cm,align=center,minimum height=4.9cm,anchor=north,inner sep=1.5mm] at ({x},-0.6) {{}};\n")
            W(f"\\fill[gold] ({x},-1.25) circle (0.42);\\node at ({x},-1.25) {{\\includegraphics[width=0.44cm]{{{ic}_n.png}}}};\n")
            W(f"\\node[text width=2.4cm,align=center,anchor=north] at ({x},-1.8) {{\\hd{{\\large {e(f)}}}\\\\[0.1cm]{{\\footnotesize\\color{{navy2}}{e(desc)}}}}};\n")
            W(f"\\node[fill=palegold,rounded corners=1mm,text width=2.2cm,align=center,anchor=south] at ({x},-5.35) {{{{\\tiny\\bfseries\\color{{dgold}}OUTPUT}}\\\\{{\\footnotesize {e(outp)}}}}};\n")
            W(f"\\node[circle,fill=navy,draw=gold,line width=1.2pt,minimum size=0.9cm,text=gold,font=\\bfseries\\small] at ({x},0) {{{dy}}};\n")
            if i < len(d["days"]) - 1: W(f"\\draw[gold,line width=1.2pt,-{{Triangle[length=2mm]}}] ({x+0.55},0) -- ({x+sp-0.55},0);\n")
        W(r"\end{tikzpicture}" + "\n"); endf()
    elif t == "cycle":
        frame(d["title"]); W(r"\centering\begin{tikzpicture}" + "\n")
        W(r"\draw[gold,dashed,line width=0.8pt] (0,0) ellipse (5.0cm and 2.25cm);" + "\n")
        W(r"\node[ellipse,fill=navy,draw=gold,line width=1.5pt,minimum width=3cm,minimum height=2.1cm,align=center] at (0,0) {\includegraphics[width=0.55cm]{FaBrain_g.png}\\{\color{gold}\headfont\bfseries Research loop}};" + "\n")
        n = len(d["steps"])
        for i, (h, b, ic) in enumerate(d["steps"]):
            ang = 90 - i * 360 / n
            x, y = 5.0 * math.cos(math.radians(ang)), 2.25 * math.sin(math.radians(ang))
            W(f"\\node[fill=pale,rounded corners=2mm,inner sep=1.5mm] at ({x:.2f},{y:.2f}) {{\\begin{{tabular}}{{@{{}}L{{0.85cm}}@{{}}L{{2.9cm}}@{{}}}}\\icN[0.7cm]{{{ic}}} & \\hd{{\\small {i+1}. {e(h)}}}\\newline{{\\scriptsize\\color{{navy2}}{e(b)}}}\\end{{tabular}}}};\n")
        W(r"\end{tikzpicture}" + "\n"); endf()
    elif t == "jd":
        frame(d["title"]); W(raster(3))
        for i, (h, lst, ic) in enumerate(d["cols"]):
            sty, col, hc, mac = ("dcard", "white", "gold", "icG") if i == 0 else ("card", None, "navy", "icN")
            W(f"\\begin{{tcolorbox}}[{sty}]\\{mac}[0.8cm]{{{ic}}}~{{\\color{{{hc}}}\\hd{{\\large {e(h)}}}}}\\\\[0.1cm]{items(lst, r'\scriptsize', col, '0.15em')}\\end{{tcolorbox}}\n")
        W("\\end{tcbraster}\n"); endf()
    elif t == "rowcards":
        frame(d["title"], "[shrink=12]")
        W(r"{\renewcommand{\arraystretch}{1.05}\rowcolors{2}{pale}{white}\begin{tabularx}{\textwidth}{@{}m{0.7cm}>{\headfont\bfseries\raggedright}m{3.6cm}>{\raggedright}m{3.9cm}>{\itshape\color{dgold}\raggedright\arraybackslash}X@{}}" + "\n")
        W(" & " + " & ".join(f"{{\\tiny\\bfseries\\color{{muted}}{h.upper()}}}" for h in d["head"]) + r"\\" + "\n")
        for c, w_, f_, ic in d["rows"]:
            W(f"\\icN[0.5cm]{{{ic}}} & {{\\footnotesize {e(c)}}} & {{\\footnotesize {e(w_)}}} & {{\\footnotesize {e(f_)}}}\\\\\n")
        W(r"\end{tabularx}}" + "\n")
        if d.get("note"): W(f"\\par\\vspace{{0.1cm}}{{\\footnotesize\\itshape\\color{{dgold}}{e(d['note'])}}}\n")
        endf()
    elif t == "ladder":
        frame(d["title"]); W(r"\centering\begin{tikzpicture}" + "\n"); n = len(d["rungs"]); bw = 2.3
        for i, (h, b, ic) in enumerate(d["rungs"]):
            ht = 2.75 + i * 0.38; x = i * (bw + 0.12); top = i == n - 1
            fill, tc, bc, mac = ("gold", "navy", "navy", "icN") if top else (("navy2" if i % 2 else "navy"), "gold", "white", "icG")
            W(f"\\fill[{fill},rounded corners=2mm] ({x},0) rectangle ({x+bw},{ht});\n")
            W(f"\\node at ({x+bw/2},{ht+0.5}) {{\\{mac}[0.75cm]{{{ic}}}}};\n")
            W(f"\\node[anchor=north west,text width={bw-0.25:.2f}cm,align=left] at ({x+0.08},{ht-0.08}) {{{{\\color{{{tc}}}\\headfont\\bfseries\\small {e(h)}}}\\\\[0.1cm]{{\\color{{{bc}}}\\scriptsize {e(b)}}}}};\n")
        W(r"\end{tikzpicture}" + "\n"); endf()
    elif t == "closing":
        dark_begin(True)
        W(r"\centering\vfill\tikz\node[fill=white,draw=gold,rounded corners=2mm,inner sep=1.5mm]{\includegraphics[height=2.2cm]{logo_orig.png}};\\[0.35cm]" +
          f"{{\\color{{white}}\\headfont\\bfseries\\fontsize{{26}}{{30}}\\selectfont {e(d['title'])}}}\\\\[0.2cm]{{\\color{{gold}}\\itshape {e(d['sub'])}}}\\\\[0.5cm]" +
          r"\begin{tabular}{@{}cl@{}}" +
          "".join(f"\\includegraphics[height=0.35cm]{{{ic}_g.png}} & {{\\color{{white}} {e(txt)}}}\\\\[0.08cm]" for ic, txt in
                  [("FaGithub", d["lines"][0]), ("FaEnvelope", "cto@algoprofessor.com"), ("FaGlobe", "www.algoprofessor.com")]) +
          r"\end{tabular}\\[0.4cm]" + f"{{\\color{{gold}}\\small\\bfseries {e(m['author'])}}}\\vfill\n")
        dark_end()
    elif t == "sources":
        frame(d["title"])
        W(r"{\small\begin{enumerate}\setlength\itemsep{0.4em}" + "\n" + "".join(f"\\item {e(i)}\n" for i in d["items"]) + r"\end{enumerate}}" + "\n"); endf()

W(r"\end{document}" + "\n")
(HERE / "AlgoProfessor_AI_Scientist_2026.tex").write_text("".join(out), encoding="utf8")
print("tex written")
