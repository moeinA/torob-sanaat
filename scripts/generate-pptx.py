import os
import struct
import zipfile
import xml.etree.ElementTree as ET
from xml.sax.saxutils import escape

SLIDES = [
    {
        "eyebrow": "01  ·  INTRODUCTION",
        "title": "Hi, I’m Moein Abolhasani.",
        "desc": (
            "Product designer and builder turning messy real-world problems into fast AI products. "
            "For the Torob AI Product Engineer challenge, I built TorobSanaat (ترب‌صنعت) — moving "
            "beyond a traditional search engine into an AI answer engine for Iranian manufacturing."
        ),
    },
    {
        "eyebrow": "02  ·  PROBLEM",
        "title": "How to make it? Where to make it?",
        "desc": (
            "In physical product design, every maker hits the same two questions: which manufacturing "
            "process fits my part, and which real workshop can actually build it. Unlike consumer Torob, "
            "there is no SKU—supply is fragmented across Instagram and Divar with zero structured specs."
        ),
    },
    {
        "eyebrow": "03  ·  SOLUTION & DECISIONS",
        "title": "Four connected layers, built on real supply.",
        "desc": (
            "Combined a single-page AI Answer Engine, a verified directory of real Iranian industrial "
            "zones and workshops, and paid engineering mentors — choosing asset-light direct inquiry "
            "over escrow, honest CTAs over fake prices, and strict off-topic & city guardrails."
        ),
        "process": [
            ("01", "Problem from\nExperience", "Target the\nUnknown-SKU gap", "Product Design"),
            ("02", "Describe\nto AI", "PRD, flows &\nnon-goals", "Antigravity"),
            ("03", "Market\nResearch", "Pure discovery,\nno escrow", "Web Search"),
            ("04", "IA &\nWireframes", "4 layers: AI,\nzones, shops, mentors", "Specs & Flows"),
            ("05", "First\nVersion", "Fast RTL static\nprototype", "Next.js 15"),
            ("06", "UX\nPolish", "Answer Engine,\nbento, Dark Mode", "Nano Banana"),
            ("07", "Live AI &\nReal Data", "Grounded RAG\n& guardrails", "Workers AI + D1"),
        ],
    },
    {
        "eyebrow": "04  ·  DEMO",
        "title": "TorobSanaat Live",
        "desc": (
            "Live walkthrough of the AI Answer Engine, off-topic & Shiraz city guardrails, "
            "3×3 bento grid, workshop PDP modals, mobile drawer, and Dark Mode."
        ),
        "link_label": "torob-sanaat.moeinabolhasanib.workers.dev ↗",
        "link_url": "https://torob-sanaat.moeinabolhasanib.workers.dev",
        "mockup": "docs/assets/home-mockup.png",
    },
    {
        "eyebrow": "05  ·  TECH SIDE",
        "title": "Grounded AI on Cloudflare’s edge.",
        "desc": (
            "Next.js 15 SSG + Cloudflare Workers + Workers AI (Llama 3.3 70B) with Top-K retrieval "
            "from Cloudflare D1 — strictly hydrating real workshop rows and hardened with Origin "
            "allowlisting, per-IP rate limiting, and CSP/HSTS headers."
        ),
        "link_label": "github.com/moeinA/torob-sanaat ↗",
        "link_url": "https://github.com/moeinA/torob-sanaat",
    },
]

# 16:9 Widescreen in EMUs (13.333 in x 7.5 in)
SW = 12192000
SH = 6858000


def get_png_size(path):
    with open(path, "rb") as f:
        header = f.read(24)
    w, h = struct.unpack(">II", header[16:24])
    return w, h


def make_text_shape(shape_id, name, x, y, cx, cy, text, font_size_pt, color_hex, bold=False, align="l", line_spc_pct=130000, hlink_rid=None):
    paragraphs = []
    for line in text.split("\n"):
        b_attr = ' b="1"' if bold else ""
        u_attr = ' u="sng"' if hlink_rid else ""
        hlink_xml = f'<a:hlinkClick r:id="{hlink_rid}"/>' if hlink_rid else ""
        sz_val = int(round(font_size_pt * 100))
        if line == "":
            paragraphs.append(
                f'<a:p><a:pPr algn="{align}"><a:lnSpc><a:spcPct val="{line_spc_pct}"/></a:lnSpc></a:pPr>'
                f'<a:endParaRPr lang="en-US" sz="{sz_val}"/></a:p>'
            )
        else:
            paragraphs.append(
                f'<a:p><a:pPr algn="{align}"><a:lnSpc><a:spcPct val="{line_spc_pct}"/></a:lnSpc></a:pPr>'
                f'<a:r><a:rPr lang="en-US" sz="{sz_val}"{b_attr}{u_attr} dirty="0">'
                f'<a:solidFill><a:srgbClr val="{color_hex}"/></a:solidFill>'
                f'<a:latin typeface="Inter"/><a:ea typeface="Inter"/><a:cs typeface="PelakFA"/>'
                f'{hlink_xml}'
                f'</a:rPr><a:t>{escape(line)}</a:t></a:r></a:p>'
            )
    p_xml = "".join(paragraphs)
    return f"""
    <p:sp>
      <p:nvSpPr>
        <p:cNvPr id="{shape_id}" name="{escape(name)}"/>
        <p:cNvSpPr txBox="1"/>
        <p:nvPr/>
      </p:nvSpPr>
      <p:spPr>
        <a:xfrm><a:off x="{x}" y="{y}"/><a:ext cx="{cx}" cy="{cy}"/></a:xfrm>
        <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
        <a:noFill/>
      </p:spPr>
      <p:txBody>
        <a:bodyPr wrap="square" rtlCol="0" anchor="t" lIns="0" tIns="0" rIns="0" bIns="0"/>
        <a:lstStyle/>
        {p_xml}
      </p:txBody>
    </p:sp>"""


def make_rect_shape(shape_id, name, x, y, cx, cy, color_hex, stroke_hex=None, radius=False):
    geom = '<a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val 4000"/></a:avLst></a:prstGeom>' if radius else '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>'
    ln = f'<a:ln w="12700"><a:solidFill><a:srgbClr val="{stroke_hex}"/></a:solidFill></a:ln>' if stroke_hex else '<a:ln><a:noFill/></a:ln>'
    return f"""
    <p:sp>
      <p:nvSpPr>
        <p:cNvPr id="{shape_id}" name="{escape(name)}"/>
        <p:cNvSpPr/>
        <p:nvPr/>
      </p:nvSpPr>
      <p:spPr>
        <a:xfrm><a:off x="{x}" y="{y}"/><a:ext cx="{cx}" cy="{cy}"/></a:xfrm>
        {geom}
        <a:solidFill><a:srgbClr val="{color_hex}"/></a:solidFill>
        {ln}
      </p:spPr>
    </p:sp>"""


def make_ellipse_shape(shape_id, name, x, y, size, color_hex):
    return f"""
    <p:sp>
      <p:nvSpPr>
        <p:cNvPr id="{shape_id}" name="{escape(name)}"/>
        <p:cNvSpPr/>
        <p:nvPr/>
      </p:nvSpPr>
      <p:spPr>
        <a:xfrm><a:off x="{x}" y="{y}"/><a:ext cx="{size}" cy="{size}"/></a:xfrm>
        <a:prstGeom prst="ellipse"><a:avLst/></a:prstGeom>
        <a:solidFill><a:srgbClr val="{color_hex}"/></a:solidFill>
        <a:ln><a:noFill/></a:ln>
      </p:spPr>
    </p:sp>"""


def make_pic_shape(shape_id, name, x, y, cx, cy, rel_id):
    return f"""
    <p:pic>
      <p:nvPicPr>
        <p:cNvPr id="{shape_id}" name="{escape(name)}"/>
        <p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr>
        <p:nvPr/>
      </p:nvPicPr>
      <p:blipFill>
        <a:blip r:embed="{rel_id}"/>
        <a:stretch><a:fillRect/></a:stretch>
      </p:blipFill>
      <p:spPr>
        <a:xfrm><a:off x="{x}" y="{y}"/><a:ext cx="{cx}" cy="{cy}"/></a:xfrm>
        <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
      </p:spPr>
    </p:pic>"""


def build_slide_xml(slide_data, index, total):
    margin_x = 914400  # 1.0 in
    content_w = SW - margin_x * 2

    shapes = [
        # Top Torob Crimson accent stripe
        make_rect_shape(2, "AccentBar", 0, 0, SW, 55000, "D73948"),
    ]

    if slide_data.get("mockup"):
        # Split layout: Left text column + Right browser-framed homepage mockup
        left_w = 4350000
        shapes.extend([
            make_text_shape(3, "Eyebrow", margin_x, 1250000, left_w, 340000, slide_data["eyebrow"], 13, "E6394D", bold=True, line_spc_pct=110000),
            make_text_shape(4, "Title", margin_x, 1680000, left_w, 680000, slide_data["title"], 36, "F8FAFC", bold=True, line_spc_pct=105000),
            make_text_shape(5, "Description", margin_x, 2500000, left_w - 150000, 1750000, slide_data["desc"], 16, "CBD5E1", bold=False, line_spc_pct=125000),
            make_text_shape(15, "LiveUrl", margin_x, 4420000, left_w, 380000, slide_data["link_label"], 13, "E6394D", bold=True, line_spc_pct=115000, hlink_rid="rId3"),
        ])

        # Browser frame on right side
        img_w_px, img_h_px = get_png_size(slide_data["mockup"])
        aspect = img_w_px / img_h_px
        pic_w = 5720000
        pic_h = int(pic_w / aspect)
        bar_h = 300000
        frame_w = pic_w + 140000
        frame_h = pic_h + bar_h + 70000
        frame_x = SW - margin_x - frame_w
        frame_y = int((SH - 700000 - frame_h) / 2) + 120000
        pic_x = frame_x + 70000
        pic_y = frame_y + bar_h

        shapes.extend([
            make_rect_shape(9, "BrowserFrame", frame_x, frame_y, frame_w, frame_h, "111827", stroke_hex="273549", radius=True),
            make_ellipse_shape(10, "DotRed", frame_x + 140000, frame_y + 105000, 90000, "EF4444"),
            make_ellipse_shape(11, "DotYellow", frame_x + 275000, frame_y + 105000, 90000, "F59E0B"),
            make_ellipse_shape(12, "DotGreen", frame_x + 410000, frame_y + 105000, 90000, "10B981"),
            make_text_shape(13, "AddressBar", frame_x + 680000, frame_y + 84000, frame_w - 1360000, 180000, "torob-sanaat.moeinabolhasanib.workers.dev", 10, "94A3B8", bold=False, align="ctr"),
            make_pic_shape(14, "HomeMockup", pic_x, pic_y, pic_w, pic_h, "rId2"),
        ])
    else:
        has_process = bool(slide_data.get("process"))
        eyebrow_y = 820000 if has_process else 1180000
        title_y = 1220000 if has_process else 1620000
        title_sz = 38 if has_process else 42
        desc_y = 2600000 if has_process else 3360000
        desc_sz = 17 if has_process else 20

        shapes.extend([
            make_text_shape(3, "Eyebrow", margin_x, eyebrow_y, content_w, 340000, slide_data["eyebrow"], 13, "E6394D", bold=True, line_spc_pct=110000),
            make_text_shape(4, "Title", margin_x, title_y, content_w, 1250000, slide_data["title"], title_sz, "F8FAFC", bold=True, line_spc_pct=105000),
            make_text_shape(5, "Description", margin_x, desc_y, content_w - 200000, 1450000, slide_data["desc"], desc_sz, "CBD5E1", bold=False, line_spc_pct=125000),
        ])

        if has_process:
            steps = slide_data["process"]
            n_steps = len(steps)
            arrow_w = 150000
            box_w = int((content_w - arrow_w * (n_steps - 1)) / n_steps)
            box_h = 1860000
            flow_y = 3980000
            sid = 20
            for i, (num_str, label_str, decision_str, tool_str) in enumerate(steps):
                bx = margin_x + i * (box_w + arrow_w)
                is_last = i == n_steps - 1
                fill_hex = "2A1420" if is_last else "111827"
                stroke_hex = "D73948" if is_last else "273549"
                shapes.append(make_rect_shape(sid, f"FlowBox{i+1}", bx, flow_y, box_w, box_h, fill_hex, stroke_hex=stroke_hex, radius=True))
                sid += 1
                shapes.append(make_text_shape(sid, f"FlowNum{i+1}", bx + 100000, flow_y + 110000, box_w - 200000, 210000, num_str, 9.5, "E6394D", bold=True, line_spc_pct=100000))
                sid += 1
                shapes.append(make_text_shape(sid, f"FlowLabel{i+1}", bx + 100000, flow_y + 340000, box_w - 200000, 520000, label_str, 11.5, "F8FAFC", bold=True, line_spc_pct=115000))
                sid += 1
                shapes.append(make_text_shape(sid, f"FlowDecision{i+1}", bx + 100000, flow_y + 920000, box_w - 200000, 480000, decision_str, 9.5, "94A3B8", bold=False, line_spc_pct=120000))
                sid += 1
                shapes.append(make_text_shape(sid, f"FlowTool{i+1}", bx + 100000, flow_y + 1480000, box_w - 200000, 260000, tool_str, 9, "E6394D", bold=True, line_spc_pct=105000))
                sid += 1
                if i < n_steps - 1:
                    shapes.append(make_text_shape(sid, f"FlowArrow{i+1}", bx + box_w, flow_y + 780000, arrow_w, 300000, "→", 12, "64748B", bold=True, align="ctr", line_spc_pct=100000))
                    sid += 1

        if slide_data.get("link_url"):
            shapes.append(
                make_text_shape(15, "SlideLink", margin_x, 5150000, content_w, 400000, slide_data["link_label"], 16, "E6394D", bold=True, line_spc_pct=115000, hlink_rid="rId2")
            )

    # Footer
    shapes.extend([
        make_rect_shape(6, "FooterLine", margin_x, SH - 780000, content_w, 12000, "1E293B"),
        make_text_shape(7, "FooterBrand", margin_x, SH - 620000, 4500000, 320000, "TorobSanaat  ·  ترب‌صنعت", 11, "94A3B8", bold=True),
        make_text_shape(8, "FooterCounter", SW - margin_x - 1600000, SH - 620000, 1600000, 320000, f"0{index + 1} / 0{total}", 11, "94A3B8", bold=True, align="r"),
    ])

    return f"""<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
       xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
       xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:bg>
      <p:bgPr>
        <a:solidFill><a:srgbClr val="0B1120"/></a:solidFill>
        <a:effectLst/>
      </p:bgPr>
    </p:bg>
    <p:spTree>
      <p:nvGrpSpPr>
        <p:cNvPr id="1" name=""/>
        <p:cNvGrpSpPr/>
        <p:nvPr/>
      </p:nvGrpSpPr>
      <p:grpSpPr>
        <a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm>
      </p:grpSpPr>
      {"".join(shapes)}
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sld>"""


CONTENT_TYPES_XML = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>
  <Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/>
  <Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/>
  <Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>
  {slide_overrides}
</Types>"""

ROOT_RELS_XML = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/>
</Relationships>"""

PRESENTATION_XML = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
                xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
                xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"
                saveSubsetFonts="1">
  <p:sldMasterIdLst>
    <p:sldMasterId id="2147483648" r:id="rId1"/>
  </p:sldMasterIdLst>
  <p:sldIdLst>
    {slide_ids}
  </p:sldIdLst>
  <p:sldSz cx="{sw}" cy="{sh}"/>
  <p:notesSz cx="{sh}" cy="{sw}"/>
</p:presentation>"""

PRESENTATION_RELS_XML = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>
  {slide_rels}
</Relationships>"""

SLIDE_MASTER_XML = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
             xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
             xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:bg>
      <p:bgPr>
        <a:solidFill><a:srgbClr val="0B1120"/></a:solidFill>
        <a:effectLst/>
      </p:bgPr>
    </p:bg>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
  <p:clrMap bg1="dk1" tx1="lt1" bg2="dk2" tx2="lt2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>
  <p:sldLayoutIdLst>
    <p:sldLayoutId id="2147483649" r:id="rId1"/>
  </p:sldLayoutIdLst>
</p:sldMaster>"""

SLIDE_MASTER_RELS_XML = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/>
</Relationships>"""

SLIDE_LAYOUT_XML = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
             xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
             xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"
             type="blank" preserve="1">
  <p:cSld name="Blank">
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sldLayout>"""

SLIDE_LAYOUT_RELS_XML = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/>
</Relationships>"""

def build_slide_rels_xml(slide_data):
    rels = [
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>'
    ]
    next_id = 2
    if slide_data.get("mockup"):
        rels.append(
            f'<Relationship Id="rId{next_id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/home-mockup.png"/>'
        )
        next_id += 1
    if slide_data.get("link_url"):
        rels.append(
            f'<Relationship Id="rId{next_id}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="{escape(slide_data["link_url"])}" TargetMode="External"/>'
        )
    return (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">\n  '
        + "\n  ".join(rels)
        + "\n</Relationships>"
    )

THEME_XML = """<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="TorobSanaat">
  <a:themeElements>
    <a:clrScheme name="TorobSanaat">
      <a:dk1><a:srgbClr val="0B1120"/></a:dk1>
      <a:lt1><a:srgbClr val="F8FAFC"/></a:lt1>
      <a:dk2><a:srgbClr val="111827"/></a:dk2>
      <a:lt2><a:srgbClr val="CBD5E1"/></a:lt2>
      <a:accent1><a:srgbClr val="D73948"/></a:accent1>
      <a:accent2><a:srgbClr val="E6394D"/></a:accent2>
      <a:accent3><a:srgbClr val="94A3B8"/></a:accent3>
      <a:accent4><a:srgbClr val="475569"/></a:accent4>
      <a:accent5><a:srgbClr val="1E293B"/></a:accent5>
      <a:accent6><a:srgbClr val="334155"/></a:accent6>
      <a:hlink><a:srgbClr val="E6394D"/></a:hlink>
      <a:folHlink><a:srgbClr val="FDA4AF"/></a:folHlink>
    </a:clrScheme>
    <a:fontScheme name="TorobSanaat">
      <a:majorFont><a:latin typeface="Inter"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont>
      <a:minorFont><a:latin typeface="Inter"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont>
    </a:fontScheme>
    <a:fmtScheme name="TorobSanaat">
      <a:fillStyleLst>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
      </a:fillStyleLst>
      <a:lnStyleLst>
        <a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>
        <a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>
        <a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln>
      </a:lnStyleLst>
      <a:effectStyleLst>
        <a:effectStyle><a:effectLst/></a:effectStyle>
        <a:effectStyle><a:effectLst/></a:effectStyle>
        <a:effectStyle><a:effectLst/></a:effectStyle>
      </a:effectStyleLst>
      <a:bgFillStyleLst>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
        <a:solidFill><a:schemeClr val="phClr"/></a:solidFill>
      </a:bgFillStyleLst>
    </a:fmtScheme>
  </a:themeElements>
</a:theme>"""


def main():
    out_path = os.path.join(os.getcwd(), "docs", "TorobSanaat_Presentation.pptx")
    n = len(SLIDES)

    slide_overrides = "\n  ".join(
        f'<Override PartName="/ppt/slides/slide{i}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>'
        for i in range(1, n + 1)
    )
    slide_ids = "\n    ".join(
        f'<p:sldId id="{255 + i}" r:id="rId{i + 1}"/>'
        for i in range(1, n + 1)
    )
    slide_rels = "\n  ".join(
        f'<Relationship Id="rId{i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide{i}.xml"/>'
        for i in range(1, n + 1)
    )

    xml_files = {
        "[Content_Types].xml": CONTENT_TYPES_XML.format(slide_overrides=slide_overrides),
        "_rels/.rels": ROOT_RELS_XML,
        "ppt/presentation.xml": PRESENTATION_XML.format(slide_ids=slide_ids, sw=SW, sh=SH),
        "ppt/_rels/presentation.xml.rels": PRESENTATION_RELS_XML.format(slide_rels=slide_rels),
        "ppt/slideMasters/slideMaster1.xml": SLIDE_MASTER_XML,
        "ppt/slideMasters/_rels/slideMaster1.xml.rels": SLIDE_MASTER_RELS_XML,
        "ppt/slideLayouts/slideLayout1.xml": SLIDE_LAYOUT_XML,
        "ppt/slideLayouts/_rels/slideLayout1.xml.rels": SLIDE_LAYOUT_RELS_XML,
        "ppt/theme/theme1.xml": THEME_XML,
    }

    for idx, slide_data in enumerate(SLIDES):
        num = idx + 1
        xml_files[f"ppt/slides/slide{num}.xml"] = build_slide_xml(slide_data, idx, n)
        xml_files[f"ppt/slides/_rels/slide{num}.xml.rels"] = build_slide_rels_xml(slide_data)

    # Validate every XML document before writing zip
    for name, content in xml_files.items():
        ET.fromstring(content.encode("utf-8"))

    with zipfile.ZipFile(out_path, "w", zipfile.ZIP_DEFLATED) as zf:
        for name, content in xml_files.items():
            zf.writestr(name, content.encode("utf-8"))
        zf.write("docs/assets/home-mockup.png", "ppt/media/home-mockup.png")

    print(f"Updated 5-slide PPTX with live homepage mockup at {out_path} ({os.path.getsize(out_path)} bytes)")


if __name__ == "__main__":
    main()
