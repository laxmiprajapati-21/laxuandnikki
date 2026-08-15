import json
import urllib.request
from urllib.parse import quote

url = "https://archive.org/advancedsearch.php?q=title%3A%22Tum+Hi+Ho%22+AND+Aashiqui&fl[]=identifier&rows=10&output=json"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})

try:
    with urllib.request.urlopen(req) as resp:
        data = json.loads(resp.read().decode('utf-8'))
        docs = data['response']['docs']
        for d in docs:
            ident = d['identifier']
            meta_url = f"https://archive.org/metadata/{ident}"
            try:
                m_req = urllib.request.Request(meta_url, headers={'User-Agent': 'Mozilla/5.0'})
                with urllib.request.urlopen(m_req) as m_resp:
                    m_data = json.loads(m_resp.read().decode('utf-8'))
                    for f in m_data.get('files', []):
                        fname = f.get('name', '')
                        if fname.lower().endswith('.mp3') and 'remix' not in fname.lower():
                            safe_name = quote(fname)
                            download_url = f"https://archive.org/download/{ident}/{safe_name}"
                            print("TRYING:", download_url)
                            dl_req = urllib.request.Request(download_url, headers={'User-Agent': 'Mozilla/5.0'})
                            with urllib.request.urlopen(dl_req) as audio_resp:
                                audio_data = audio_resp.read()
                                if len(audio_data) > 500000:
                                    dest_file = r"C:\Users\HP\.gemini\antigravity\scratch\laxu-and-nikki-love-care-website\tum-hi-ho.mp3"
                                    with open(dest_file, "wb") as out:
                                        out.write(audio_data)
                                    print("DOWNLOADED_REAL_TUM_HI_HO_SUCCESSFULLY", len(audio_data))
                                    exit(0)
            except Exception as e:
                print("Error metadata:", e)
except Exception as e:
    print("Error search:", e)
