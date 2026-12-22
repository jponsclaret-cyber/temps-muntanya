# Baixa previsions arxivades (Open-Meteo) i mesures reals (Meteocat) de 13 estacions d'alta muntanya.
# Per a un altre període, canvia A i B aquí i les dates de prova_codi.mjs. Després: node prova_codi.mjs ../index.html
import json,urllib.request,urllib.parse,time,datetime as D,os,concurrent.futures as cf
ST=[("ZB","Salòria",2451,42.51939,1.36597),("Z3","Malniu",2229,42.46605,1.7785),("Z1","Bonaigua",2262,42.64691,.98486),("ZC","Ulldeter",2413,42.42102,2.24593),("Z2","Boí",2537,42.46603,.88403),("DG","Núria",1971,42.39848,2.15517),("Z6","Sasseuva",2226,42.77011,.73198),("ZE","Port del Comte",2288,42.19084,1.53213),("VS","Lac Redon",2245,42.63836,.7789),("Z7","Espot",2519,42.5341,1.05474),("ZD","Tosa d'Alp",2478,42.32213,1.89716),("Z9","Cadí Nord",2145,42.29265,1.71498),("Z5","Certascan",2398,42.7003,1.272)]
A,B="2026-09-21","2026-12-20"
MS="ecmwf_ifs,meteofrance_seamless,icon_seamless,gfs_seamless,ukmo_seamless,gem_seamless,dmi_harmonie_arome_europe"
def get(u,n=8,to=400):
    for i in range(n):
        try: return json.load(urllib.request.urlopen(u,timeout=to))
        except urllib.error.HTTPError as e:
            b=e.read()[:200]; print(e.code,b,flush=True)
            time.sleep(65 if e.code==429 else 10)
        except Exception as e: print("reintent",e,flush=True); time.sleep(5)
    raise SystemExit("prou")
codes=",".join(f"'{s[0]}'" for s in ST)
def obs(i):
    f=f"obs_{i}.json"
    if os.path.exists(f): return i
    a=D.date.fromisoformat(A)+D.timedelta(days=7*i); b=a+D.timedelta(days=7)
    w=f"data_lectura>='{a}T00:00:00' AND data_lectura<'{b}T00:00:00' AND codi_estacio in({codes}) AND codi_variable in('32','35','50','53','56')"
    t=time.time(); r=get("https://analisi.transparenciacatalunya.cat/resource/nzvn-apee.json?"+urllib.parse.urlencode({"$where":w,"$select":"codi_estacio,data_lectura,codi_variable,valor_lectura,codi_estat","$limit":50000}))
    json.dump(r,open(f,"w")); print("setmana",i,len(r),round(time.time()-t),"s",flush=True); return i
ex=cf.ThreadPoolExecutor(4); F=[ex.submit(obs,i) for i in range(13)]
for c,n,e,la,lo in ST:
    f=f"prev_{c}.json"
    if os.path.exists(f): continue
    v=",".join(f"{x}_previous_day{d}" for d in(1,3) for x in("temperature_2m","wind_gusts_10m","precipitation"))
    P=get(f"https://previous-runs-api.open-meteo.com/v1/forecast?latitude={la}&longitude={lo}&elevation={e}&hourly={v}&start_date={A}&end_date={B}&timezone=UTC&models={MS}")
    json.dump(P["hourly"],open(f,"w")); print(n,len(P["hourly"]["time"]),flush=True); time.sleep(8)
[x.result() for x in F]; print("FET")
