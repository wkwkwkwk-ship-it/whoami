const LOGO={"qg": "data:image/png;base64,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", "qio": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAaQAAAC3CAMAAABqp9qGAAABgFBMVEVda1pWZDSen6DKqEtVrXFRKyKUzajFn0kwoVvFoEnlz0Kllzp/fwG9tz7Jy8oKk0NNijqSazdxwZIkNB0BXVS73sflyS4ImzEGj0qrnEMgRyB7e3vIt0G8fzz//3+RLCiqVVW9mkioU0IA///qRD/QTUb///8A/39duIL/fwDMmTMKkj/MzDM/QEG+v8D/VVUAAAAAAAALlUT9/v05tUlcrUX51Qby2TPsSEKcWjHKo0vDnUwbWy1jt0oKk0MVFxQqqUkKk0QAfz8AjTcAAAAAAAAA/wAAAAAIlESjXTFdskXYszSmYTX//wD95TYKk0MEkD0AAAAAqVStqFLQqzsAAAAAAAAKk0IAfwDDnUkWoUcvNyvivCgKkkMtWC4tJBqDQTgGlzcoKCRjqE7/f39XiUcvRixwRy8pGhPQ59b/AABMOCdxuoeu1bfGm0bo6ejDnknU2dYrYzHFoEnuyhe9nU63UEZblknEnkkYJRYdYTAAf3/zUUlXQzFGRkfTUEoq6ICFAAAAgHRSTlP4+PcX/fj/pv9f+PgCBfpu+vj/+AP/+g4Z+PwC+QQC/wMn+QH/+AEC/wIFSAX6+QMA+v7+//7+/v7++fj+/dv7/48E/k/RAS0R/v7z+wH9rf+xAwf5kG9RAjT++Pgy+PjuCvr4AvX5+Pv/Afj//xL7T/r41fkQ7/fH+/4C9/35/okPYaYAACCGSURBVHhe7Z35Xxs50odt7mMIEBjIMcnOsfe+h2yvh3F7obkJt22CIXEwGzu2ISYhIczrMEyy//r7KZXULfUtHxCCv79MAj4yerpKpVKpFCJXosWlyNKi+U0r6Uhk1+eLF9NLkSVJu8In3CqFruT/diUCWjG+awn+6kkJMNqVvpJ/7Renq4G0S8fboILMIh6DsUIxtimhrgYSmoUBaRFH37Qsq9wYRSK30uNdJSTDWflBcmd0Ox3eVUIK6u44I/2oW5Svj/xq1XpI2Ww2izPM0i4TCwp2s9msg/vijI7+8/svgn6v+E1kX61aDYl5NnfZAjYWVUS6JUS//PLLv9uQWiSXKE1QVv5mV0ZtSC2Thw0xycslbnk2O2pDap38IUmW5MGobUktEy5jvSSulrwYtSG1TllIvzFIPBMn/DXtyEiM6gy1A4fWCmNuv8WsYUeOjNqQWqxAkHwYtSG1WEEg+TFqQ2qxAkDyZdSG1GL5Q/JndMshrZhaFEV/3BR8/pBYwOcSM1Dd5uhu0Tdzs7S0lE7v7mYXF+tF5guJLacqznHdrYfEc2VBtZTezS6qGpgFEvtOATk+KJ6MbrMlZYPSkbW0tJsNiGplhRUsLHG3yr4T/CnzpvTDLb7ud0sa/Ba7O9+9BC8tpZ02hCQ5FpSYWsLUHf1BVXJ2Px4d/Sj94BZD8htFf6W9Sq18GPFKB3R3oikBEv1PIqXbDIlk02kju2ZR6P7g/fvhcDhczRXGPE3KxaICzHh0q4I5QJMSEvm/NiSQsTO7srKYzVppHQ1uTWyBBgYGJtafDt7/MTx2qLvQSjsEf0Eh8c1BTgkZtSGhbNvnK4uShzoc3JpiorSA13eDo+GqI6q0ZZvVGHwPYZWDsSErLInakNwggRbFXaDwgIFJpDU1cH80nLMPvoWTcyWqII5VpMTsqA3JCxJwMu1JMCZRYFVTE/dHwwUrKTmQgCwGqxbi6Qz2DGQXF4ViIXPDz2DUdncu7s6QYANhiY4V1dT6/fChZRVlcXvOi1lLxolTEhxpO3BwnpMEmZjGbC7PYlMDg6MWTrtiCsk3LYRe1uY825B8IREzr3f4nXVismhra2pg9JM0ymnTlzlDsliSA6U2pACQiFFIot/3oTQFk9TAYFXkZGDCScjwgRgkLNkgCbaEWNuQAkEyx82MxT20NbAuzU/85BhEDgIUunZ1OiDBSoyXFtH1tSEFg2QecQhEaQrMSXR7rBwouyvX1+1Kc5agxd1diA7bkAQFqQXn0XgwSsBpPSyEaG44PNWGpAjJmJiCUpra2poQoz1bHsJfbUiqkDgl3S/GE7Q1MGgG5UvKW7ptSMqQOKXDAa+owRqVDwyaTs/vrLlVbUjqkDilT76BuGxNowYmRWNqQ6oDEqcUVqI0tTUQNhZOSjNTG1I9kHiM57+otST3Bo1UuUoXhjakuiCxfTmlaQm0NTXKjUnB5bUh1QeJ7fgoOjzA9J2RLArchqENqT5IvBAh8GrJ0NaAYUxBJ6YmQ3q9qaLX/uu4oFpe3lfSstMHB8k4GMLUw6FCGG5s5t7ni6aAlJoI6fXO0MOgY8r0amhH8R2O2p/PqH9MZt4GSgkSc3ijahEezkwDvNoo2IqpaZB2XsE47bzdeRtUnW8poceP3Qc4c7mMuvSgQH+VeaKmyUn6LvmrlSAxh6dP1ENpigfjgSg1CdKrV4S87e/t7f2Y1IIq+bG3t79/iDC+dklP+r4LShjng+G5maiiZuaGDwgh4/XOSUbxj3rsQI1pkEV5QSg1BdLmDiHPehFPMrjw9b3PCOl0mp2WCdmb20bN7RGZGdPyJXm5t63Ix9D2HiF/ER4FNUviu0sKOTwxnadAqRmQvgFElI+mPVURENU0DTBt2gxln2TE0Z/LOEz2GUL2lG1I1MweEWxUERKLHeozpamt+8yW/KOHJkB6THZ6KaH18/Of1XQ+sU7R9hNiizmW720/F8dzzm5Kk+QJcnw++09Vzc7ip8+Nmy5PFRKLHeozJdPj+a6XGoe0Q374qGlJ7YUaH0MvtKSm9Q4RGniYmifD0Wh0lisaje6Rv1hfco+akTohJvjU6MyBET+oQmrMlExb8tu7aBhSJ3n2QUsm60UEWk8mtQ9vyfcSgmWyLQ7/82h0jryUXjFJ9hpCBKLWZFBShsRMaaKOxRKNHpjHc6hCkdQopO9JJ5iRqp+Tda4ltQ+/wtwmaHwmGjV92Gw0ui1HePNNYPRPNKZ7zOMpQ2KmpJ52YNpiyQefbGuDkB6SZ5qWfFqnpzNEKXVuStHDEzskMSYfR0aqU5FdaEuX8HioQ8Lhy9VpSVNTW2y95D0tNQZp85vOj01g9DOl1PtqR6TkDemSHDSH0T+B0syTzE91QWLZ8LpNaWqA7V14TkuNQdohvVpSa9SOQECpn4hJIm9Iy+ANm2BHIIjxaFCibkks7VBnFE4zRLhd6+nwGoK0Q941PB9xTSQ1rfO1EOJB5OY6J41j7Ne4swNh6DheFyQ84Kr7lDuw00wo6z4gLpe8HF4jkDa/+fWjlpxohiHRGE/rFUzJEt3NwtNO822gSzLZPEaU0sz4cn2QMBnu7u/omZjv7o/COc5wODx6/zso8hJTDzgteUV4jUCihtRw0GBIS2rPTEpsnYS2MgsP+4EZOGTIXNOcHXN4eyRTj7tjA+ji72hFuPUoTKQaHhwQODGH55HEawTSnx9/1JJy8H0+sR5cE/J7X4ApCYmHzIyYcXi+bTLaJ0/shmSsewNJdpRgSi/rsyQPf7e1NWHWNMjSq4MTnBPP4rnHDg1A2iGdFkM6fxo8uwrS1iVXqWnJHWKkWpd5zge1fW/ZiMDRyqRxljJIQSRjwjC8jsDBfalkqS+2SQ8b5oQb6jZTWtxNs/aSbgX7+Ot02r14eYf0a1KmASI0hSw4pGSlVfC6HOD9RMb3tmfMLLgoKRvBlqQKnOhLRcg0oTFfFyR8zG3+bmtdPqDkJHYClyceLKZk7frgcKrClKuz/HOvJg4yXZH2v3sWVO/6gZJgS+fg74ZMFtJ+kmlHhFBvJ44xNbXhvcAapnlZ4RMwoVEXJEwNVS0xm7Grx1TIfQblCvJBdcS0hTzlgba1ovKE5ELpNRnSNDFseJrUen912ZpzVucHLSl4vHNN6yV/Fl+a4Vt90s4sLmSFIYYR31P6ZpquED0eLGjrChz4elbK320Jpd8RPdTR8T7GdXqnIyScfi5AXLj1HaIU/xfsbY4cOqKIcozhvyGdSTG2m0hqH/9O/mvn8U4wPd55RH7VpMhD0z7+au4sWUtLhClpLxp9Lq2hogdkfHI+sF4uU0oy54M6IeHJPbFOkid7YAUV6jg1ABm6I3CCg9LMlMSdJZshFeRmQ7bWEY4O7yF5lhTtYD2pvSOPlJ7nIZjVhHXWU00TILnqJcQNghnQCeWe0jeTecu0RiOHutwd83fmpLQ1YMxGBSdCqI7P3AzGBrbYrCSslVh+XbjoRTKkX3750fwVGqbjQouukoQdiqdasvO1fYPVSzubzyR/91RLmpB+enIg6d4T/lEvydxzERIM8L5bDYSL5vdla3wefb5XJyTW+ownHbYGeMGW3mG3IUEdvOQYDkpjgGe6LITU/bshW4dC81e/HylA+tDpsAvuJeoxhUlpXYQEuTtJxkLJAdITxwoID2XIPcnfPYdZrT5LQs80xialrQE+44Qc/JysDuaz9MEJTA6ZLgsh/eGXP3q1j0T98Xd6m1JAS/p4fZBeqkOSg49GIOGktE5zPQajgrcZod5znzfI0g7GY8UhBdFNsaRrhYSBGKbvuB19djCjjtDn3GcLuw6cmfTvMINn+LsbBMmSBWfxnYO7u1ZIOKAYObBq/JBDRMemIMuvOCWEZLlE7g9BDOm6LelmQGKRAyx42Earg6tjMCIR3WVikkO0tiXRAuPmzUkYORwOGKlSxui0I/SZuzeDUUS3OsI74pKHp4bakJoNiWbZ9IGtATQH5tBCOPifaYRggqB/l2QCNLvZtCE1GxKGd4NbOOsghffGwUuwqxDig9+aGSJDAiW+jd6yELz566QbMiex8A6r6ArUnZ2a+bmOWOwUDUnvuMN93WlHKPfZyEeYlPhqhy1m//On/wTQ9S5mbwgk3K34hCRwQjKSPpHIaYxDuGPYDnOFOf4D8+VSB/eIHkj0ex1LWexpoVtrSWKbYpyQhDgBoOFfjeD7VHKF1Dka7pBD8u8hbpFj3X8bkiU9gB4N/RmzjBDzbzIkk5EZqxtUrb1yA8sxB9aGZMocSXR2bA4ylkuIgP/VjCIEB8jnMGM5q3hvhnNJWBuSKWPzh00yd9CqzPgNLItPQKYrFPN7/Kfm1OLboFqQdK+moDYkB0jMWHCKMcICmJU6jFCOGVJI2K4FMVMSk9krcJ/9IjSj9lTW/SqnNiRTfJYvcNuhAZdDAs+kYfslMyW/YzBqUoD02iL+Rb77STckBDcaFRojDyOumxG3qFMxwBDEAzy/E2VKUoDkpq8OkplN6BCLT2gs0dHRQZ2h3RUysYjwuiD97fuHr0w9NI70fTWQWCQmTkKy3uPqlWaM6OTj4ArZXOV7glZFQS1pk/za+6FX1Ie3rHDra4PkMgnFjH1yGljQycfBFbJJ6Zog7VgbcPzATjF/bZCkbaT3HR2chBl0U4x3rK4QhZPVFwIJDk/gOaSvBhIm74QpKdbx3/CDAp2kcNVE5WprIEwWXZ8lCZWu618tJHPxauxT0FnKvFgJM+RuwkmpDclQU3dmWYbViBvMLT7gxqsYQhjdtSEFVisg8T1XYS8JVrdoILrDZp9FSLNtSS21JD7hCAlUsB1c/wQow2tDsqi5loRpcAaJRWmRHMvOISR/Q7oaSM4VrJsQgn+BgUPzyoz5JcsMEpuDDNNBSL41xxxSazMOyeSO3NME5QVps9+9YN+9j0NzasGtBfv114LzM0psTkJIZlEQ/btn7M2Eb2wqJMejL3+3z9wekDqhV4dwulk6VaEE6WCf9p0JrnkyLJ3MaORUBYfEojuckoQ5qKOg+xfvGxFGUyFtwvkkwY2d01ZbnY+GLPqvoV9t7m6oc2ho6BH26hDOY2rgMXmO3B0SPddsO5/k2J/YTeP78PHCZzRwPgmEexXo0uRtWAVRus3dqnhN5MGH45gfnjmNim1O4t1p3mnSCSd6HNPoQ+0OKQOuShhg7GhCMsE1T6yNIBqEhJV3GBzQNLetTjWA6OTVXEiEEPlgM3TLSPa+63/XL+ldf7/Vkvr76aug36TYJGACTp8bDtMLkuXMLBwmH1Y66vcEmnU06cwsCNPgzMV15Ao5nrY7vXPHeVvJQTRRrnKHRQA9cmwR4CjRLa6b6VbpBBltXCP0gPJqAPXS4fQ5ayYQTLQnqPX0eabOQ2TGbeW26ADPxgY6qsQ3moJ0N1YQ9CO0dK2BjqqOEmae9fvGK+SWoOea9lFoEOABydJ3CBttqUrqtvE8Gh1uBBIulKz7SXxVa+yqe6oFa1lCyOtXtrY1P5+/cJQQwpmvsLSbtHSA8oCUsXdEoR0gVWTriHKvzj4OKKzZlxdDZuYhkMfDlzc1uIN2+uDvmtYA6lzTtE6hEasHpJ+ov7M2UgvUU4jJ0oONNQ+t393JkxJKyA4FSDewHdumxw2bm0Mf5cY1jQh6dYhdCb3mpJZ06ZpvBBJWGovHWv6H/oQqyEqWebsmT0mEkFe0A2tjTXK5XkAX1odCr1wvSPvLDm266hc0vYFeHg1YEquPFEyG1ZXon0MBcquG4TU1B476vmntPaFx5DvyNyFu8Wzv2fTOkQfQ8bARSBiEmzbDKo2dDjg7CouImu7tIC/3GBrlNqEJK22USzrF2NKnUe4+hNH1G48cfkeHadPpRiCxenDDlFilcYC8qjiD+V+JUIe+oU2cGmwL/vPPE8AIriUJaklkv2ndjCEu3F6ml/Q0BAmTDoYpIaRAs5GRppBbQDVPj2mDfa2xRqwvkkmtt/Oh3PPGpy94s3pOA6MZ1hGnIUjMlHi0rQgJQ8Hmhw2oV+QHuAZB7gGppPOneFmF5UoRH0hs267RjsaU0T3s3d4gJDQlvnDFPfRgMYNRB9E847Hoe9IJSThtvb4o7xxuqoBrX6y9o/wgcUpidkdVdAm8fY/fr9CYJbEAj3u4Ozm/DlCmWJTRkhmJ2xLpp606n744V7qc5/z8fP0pIPrwjLyy9ffyhQRNnBq69QWzFHPzzI4atSRefWdYz/vAUQOG660I7QxtviJv4R4y2vvWWVIrLkP4hg/9Q1JrfSZ/SCSD2Wx6hY+iEc3SLta4x2F0YWvQktiukstpCg+x3ESzM0IW7RDS2c/ui3OSSxac3hbX30mI092L7q3UTF0SclD3ZXHUjCZJxtwtbBQSc3hYtxpcjFELnR3qmx1CHj57BzcvOkjawV1Pah/oa6CKv/8t5AAd75u1QhIbg5saJ+RA/dZF1MzcpHxBZsOQ2DF0NUqMUZM3khy1KewySPKocQC9fuTSbXJ8Ozojyum+OHojAiGTB8PbMzPyy/00N3xwjxC4/MBUw5D4tDQWKO0t5WFbOiGZev1w59GQlDSgcof0aOiRdBmPRZOTk+LdsZNuW6+X8/SNy/cUbprFr5q39ARtHJJxZjxo7M2rxhWuq2+CrEcvX//tta0Q5YfX/wsva8K3oZYzmUvFaqHLTEaYjJiaAMmgFCzXwA/FXC0ju3zcnbvYZc2GPF6KqBTk/FnNgGRQCrBpbnT3vG5G9UO6ejUFktklI+Qd5Z2yBkOR62d0+yAJvUw8MJ3yVsYtXsQGU93u7urViCWtrCwuZrO79KIWc082YrZLk3THsCKaakind7PZxcWVFi9n3fVVQ1pZWcxauVik8y5QXO+lyyosgpt2drNXjuvrhIRwrEPspsLnUAj6OHR0hELm4UxvLaV3d7Mt2E131NcGSYlOE7QEhtVq108habwab/3FU/Ng85cmnzlpZTEb3HhAtptZJHn/1uoGW2tVCMmsa9U0o4/DlyZ3SEH4QCfOi4scuwYzPDJSK46EL1xsSc+PFGsjIyPs1eULeLfLaw0t7bbKpjZJZxLukeNKJm8apMVdr16bermcPzsL12rFYnFa0tra9PR0LVy2DX7urFScxl8LKha7auGzs3y57EaWRoK7rZmnhp496xTukOt8pnZf2dXJwZJWsi6A9FyufFaqFeNxHOe1tbW1uIPWpqfjXaF8OZfLFXK5XLkc7opPTzu9FD4BPyseL9ZKZ+VczoXWUrblk9SXKyuklaxT/HZxUQ6VRigbNzKy+OAzS3OGKYnzio+UQuWxQwc/uOR+IWadElp0UdX5MS2XDGnRZkO6Xg6Fa+jUHM2m2WKWVRsJhy9spJrP6UZIgLSCtT+m9HJ+hOJRoQMWYZ16vL2joyirYunMNrulWzM/fdEyIFkQ6TiRBOeDFrBWLBZrtVqpVCqd5UWdlUKlrq4izmZBoQPseFe4LFytCXFEyzfdvzRxSJIVXYRLMNMHHkv61I+Ew+WcT1St64VyOKxmnmvT08VaeEx0fUu3zJoQEuuLRnURLik87HQMR0I5+/zhIf2iHAJSQZ8CsL94WEwuXUV1xJcjCsk0Iz1fUhg7GL1aKOe7InXURTkUD44JHoZa3ozPFYzpMmPe13tjtHxpKeky+7CHigrDFo9PF6XHW1l6uQYrpKBamy4KudqALk+6+PpmycAU4vWNkUhOzYjia9Mhx5Wn660tThBzJbXHYrpkeL1AlKBMEeqqbpq256ABBD34AmXGrC2xHlJ5qOPx+Fq8bA3Zx3K58oMH+Xz+DPUbiP4pD7HegwdOGYVyMfDUBBIw+dvFfqOVpNepmeFJVmkcYsWNuaKC30FGgmXohbFyPv8vCuW3f7kJf53P58ek5E9BjVJ8bZrd9egbii+TeVaTfTM1s4c1+yE0pLKS06FPtGFHF2P5f515sLHrt7N8vmzGg2XF5yM+zSpgfUzpkhxYr8C+aZojcIltiCaCLhQf5nh8uoa+Tr/In7nbjpd+y+f54kf929GWvHOu+/UwWpClCDW1kFJ8h5/m4EBmiIZ2IdVnOc6G6aJOQqjfzjDyKCnNSqAi9bXeocPlZB12dPLm2NSbLmEMFxaAQAr/A4I/imO8sNDX1zcbdfg1gI9GxQfAj42pYZJhkJQdDoekl/NnnvbipbM8y8zVVCFNlyhcz0lpknYlU1Pft5aDIW/4+1OzPT09XdFUH/yHUlro6unpET4+dULffNwzSxHQX8/iK0/oK1N3e7hOFCgdkAxaUqSkakpr+CxHIvpYPq80ITEb+le+PMaiQ13V3U3X8Mu9IGHHWUVZGcVib5jZLPTFYrGT1MJf4V4A+qkLd2OxmPH5KYHvCbxnoQcaXCGkN7FYLBVdODaegDcKkGZeXjJIkbBq5MBDLFBhLE/j7QA2RYPyfHlMTFOEFZ+Q6RJ7QLzc3fil8imuhS6HA1ZdOJ4cEn0JJSdD6jMJxGI9CwwS/RPldZyKLpiPgAok6MHK0w25miImM7yjBqXTJRIujhxh0RVT/kEZahukBZYiozUe23nOSeykvpJS8PAfd5mCge9BU5IgxcBdSZBSYCyxk77ZLvqHrhRaUowyFiG9AX2r4u6i2yakSCSsuFSalkpSGSr94uKiXC6zXQpKC/9cLl9A5Ykt63Co5mnXhJSDlyVhVzM10ZE+EcK7EzdIsb6UBIka2HHfQiq1QN90zC0pdqdPgnScSkVTqZRaDPjEsCSwhrBq6i5fX27V1GFI6cmYni6JaQ4Pd3dJlL0dQsKogCrlDgkoCHMSvpM5Rvpnbkng2QRLOsZHQO3h2RMhAaaaShJ8bToekjZ61KSXSyqIpm35XA9I+0Q9/haHGqMyZ0sCCj0pyd3d4UFCNJoCqzpJUXdHTZP+kc1Jp+hL1SANy5AgzQobCIFDYtg6dSpG8JV+Qff+AifA16aLJZvdekG6bB0kGsh1iZAg9KMxAgj+8maBQopCx4Q+sC05cKgL0qfEoTmsOnAKDgr2ZYs1Y83jLz2Xp0V4gQMVeBJKeWEPXa8k6Ne4Q1omdaxkg1rSLGCIRU13l4rHYrG7BqTTWOxbhESt6tge3alBmkNL+rSRqAiYIpFcXmkYKal4vFYK5cvlXMEWH+h6oZArlx/kQ6Ua3WcNaqv0CeiSiy31amI14ZdxaNDdQVzX5+bu+mic8AacoWA8kiX1MEuiqHqEEJxGd8YSOZiYu/u0mljdkDFF9Fw43KVSNmIU200X47WREShGCYVKpRIUH8d5patLPaVziSWtnLDUCx1VEhuJhC+ky8bmJIA06wZpNkVtDl7DR/mYRnTmTMbmpGiUftKp4e6OIbRTDO4ESInE6kaiaonWaDFCDUsig04fsI1hqelSezd7e3EkZK+8K1RGV1cTASxpvI6kEB36nlQqtYCWxP5uWydBsoetXTkYMBhc/KQQMNpQNJqirtGEFMx2ZB0wd7eaAK2ujlaqtklFL4zlSzVevqrASlkMbrxWCj9wqJwoVBMbYEVBINErCRSF68/jb99/S0/+vqcg2LpTXMzOpjCEMy0pNUtfCilXGlWwuBsYUnMUIKWiaosk6KiGkCoICc2p0i1NTzzBlivDfF9k9XVKluUjbnhrRRqAOBa26IeVxOoG/2eyOckjd3dJoGWtmnCoLepjTozl7gAOWBJLKPAvYHx77mKega1g6a/pusmI7urIOMyxjIMJCcxpYzRRcSrGxvRPGY6u1MTjFGtxdfsSHWKxWIPPLLsdhNGPPlUSG+DmjEepEiDBqp4EZ0+9KLZCtVpSNBql1mY8BZgXYuK5IPw1Tes1kLs7YJAO0YuYg7C6MVpx8HxCnA75n3woFBqBuMA8AINVxm4yTr0Ui/GRkZFSKBQag2yRR9x+iIAEQolEYgMheSVYl2n3Z0Ut0HSdqWPOCCF1YBacbkDgZGN+Pk1PUH3bZ2TBcTqjrrHuLPgcGced2UjFQok6vo3VRKUa5LxroZAr5MbGHjx4ANhCJVpmDKqxkmP4IxAJPXjwYGxsLJcrFAIklArVKvwzLIDoPw0dsuf2+WUd2bvoQpRmBE6A1UlXlzh/3D25OxuNzt49uYtkUl13754ID8FC38mb98dveroweEv1Gb+GV/6VvuHkLujkrpB78tUk2Wc1DpGK4e8li9qAmTpcPQwypk3U4WF3BR8T2YL4tImMfBpIXdbh8HC/lUV38l64uTPLxtW6M4t7skZiTvh1Izuz/yDjJMRLI2GF6KjVVYrq35XK4ZH/8cnGpOtHR58q/06MAh63f0+CB6B+hXfjGfUkKwqSBjHlu0BaoX9A7V2IN6yL6M7GxKM+ymoUWFWrR42hcNJRtVox6LjgQU9X4Y4yQB/kuiu6YJ+bxXXXqj3evN2o1ofFvMf44EpqY4M5oXB3d3e1WnAK14OqUKhWu8GxUdfm7Nws3tdMiwSr2d9Tz7PSyV55P6EVmntCaM88KNhn9ZEQYMNy0YcTg4W42OIykQhXKtXu7kNBR6aEnwLZSiWMn4KfAEbq7GmtIaeYYAzGaJzM79Xr865bcwfYf5J1M14RTmEeWpYkvoIxpsIh5xLfNyr/ir/B96NNrVqTIb7Vq0xQTf1kb3jupmn4YJIQfhqEHSJjBeG4XgVOjnHVNWl1dSMRltKKaYWj6Kzo/eYpYzSdNI5jygdmD6vhLwIU2GfCmv9QOJtEtZ/JzN80ZS6FLpLmwWbbueZCtUKnDRW31EQBn9VEotsaS97Ck81SiwCHHg7VasVz1dICsfktUen+ZAsdb2ePAEuzjZVde68NXT+qVphRBQzE6hKDg2sxx3XzLTQiM7qTtOjACXSIuRoMnJtIiweG8NHh6uGhW/69RQ2GboIcu3StePVPK+Sq3d3mwhaBBVvpGDIjdjrhVbq7qwWvNEb6FhPyuvXFExSqUIVcDnjC0VF5KWSsnWTx5dLoKJCpdFcDZJiWbjkgT0igIC3v6EagDplRQdVPTqryVwRpdAdZ7tY1u7tZ8u9mDK1XA3debZKwc+7NGskWyh8SSq1Lbt1q03FSUEgiK7WurIHEuk638Gm8yVKEZMCCvu27u+m01LZdUdgQ/Oo7gt841QlJEhBbzEKv/d10GriBrMDgR0vpdHp3dzd7va31b57+H4DU7rzsrneGAAAAAElFTkSuQmCC", "qa": "data:image/png;base64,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"};
const $=id=>document.getElementById(id),esc=t=>String(t).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const G=9.81,CUP=.12,WL=-.65,CASH=40,QPT=10000,TOTAL=18;
/* ---------- holes ----------  d=jarak tee putih (m), e=tinggi green, gr=radius, depth/s=cekungan di sekitar pin */
const H=(name,d,e,o)=>Object.assign({name,d,e,gr:13,px:0,wind:1.5,depth:.3,s:3.2,water:[],bunk:[],theme:"park"},o);
const HOLES=[
 H("Selamat Pagi",95,0,{wind:0,depth:.36,water:[["side",-1,24]]}),
 H("Danau Teratai",108,.3,{water:[["e",0,.55,38,30]],wind:1}),
 H("Dua Penjaga",115,.8,{bunk:[[-10,-8,5],[11,-4,4.5]]}),
 H("Bukit Melati",102,6,{wind:2,theme:"pine",water:[["e",.8,.4,20,24]]}),
 H("Lembah Pinus",128,-7,{wind:2,theme:"pine"}),
 H("Pulau Kecil",112,.4,{water:[["island",0,0,62]],gr:13.5,wind:1.5,theme:"palm"}),
 H("Taman Bunga",120,1,{bunk:[[0,13,5]],px:6,theme:"sakura",water:[["e",-.7,.55,20,30]]}),
 H("Sungai Jernih",135,0,{water:[["river",.62,9]],theme:"palm"}),
 H("Tebing Kapur",142,-10,{wind:3,bunk:[[-12,3,5],[10,11,5]],theme:"pine"}),
 H("Teluk Kelapa",125,.5,{water:[["side",-1,19]],wind:3,theme:"palm"}),
 H("Puncak Awan",118,11,{wind:3,theme:"pine",bunk:[[0,-14,5]]}),
 H("Hutan Sakura",132,1.5,{bunk:[[-11,6,4],[11,6,4],[0,-13,4.5]],theme:"sakura"}),
 H("Danau Cermin",148,0,{water:[["e",-.25,.6,34,30]],px:-6,wind:2,theme:"park"}),
 H("Gurun Kecil",138,2,{bunk:[[-12,-5,6],[12,-2,6],[0,13,6],[-6,-15,5],[9,-14,4]],wind:2.5,theme:"palm"}),
 H("Jurang Sunyi",155,3,{water:[["river",.55,22]],wind:2.5,theme:"pine"}),
 H("Golden Island",130,1,{water:[["island",0,0,75]],gr:14,wind:2,theme:"palm"}),
 H("Senja Panjang",165,3,{water:[["side",1,20]],bunk:[[-13,0,5]],wind:3,theme:"sakura"}),
 H("Lembah Senja",100,-2,{bowl:true,gr:15,wind:0,theme:"sakura"})];
const TEES={hitam:{n:"Hitam",c:"#14181c",add:18},biru:{n:"Biru",c:"#1f6fe0",add:9},putih:{n:"Putih",c:"#f4f4f4",add:0},ladies:{n:"Ladies (merah)",c:"#e23b3b",add:-15}};
const allowed=g=>g=="m"?["putih","biru","hitam"]:["ladies","putih","biru","hitam"];
/* ---------- state ---------- */
let me={name:"",g:"m",member:true,tee:"putih",mates:["Bima","Sari"]};
try{Object.assign(me,JSON.parse(localStorage.getItem("qiome")||"{}"))}catch(e){}
let h=0,hole,results=[],used=0,t0=0,running=false,phase="menu",aim=0,shot=null,drag=null,muted=false;
const elapsed=()=>used+(running?Date.now()-t0:0),clock=ms=>{const t=Math.floor(ms/1000);return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")};
const startClock=()=>{if(!running){t0=Date.now();running=true}},stopClock=()=>{used=elapsed();running=false};
const nqio=()=>results.filter(r=>r&&r.qio).length;
/* ---------- terrain ---------- */
const hash=(x,z)=>{const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)};
function noise(x,z){const i=Math.floor(x),j=Math.floor(z),f=x-i,g=z-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return lerp(lerp(hash(i,j),hash(i+1,j),u),lerp(hash(i,j+1),hash(i+1,j+1),u),v)}
function makeHole(n,tee){const c=HOLES[n],D=c.d+TEES[tee].add,o=Object.assign({},c,{n,D,cx:0,cz:-D,pin:[c.px,-D+(c.bowl?0:(hash(n,3)-.5)*6)]});
 if(c.bowl)o.pin=[0,-D];return o}
function waterMask(x,z){let m=0;const dz=z-hole.cz,dg=Math.hypot(x-hole.cx,dz);
 for(const w of hole.water){let v=0;
  if(w[0]=="island")v=smooth(hole.gr+2.5,hole.gr+5,dg)*(1-smooth(w[3]-3,w[3]+1,dg+noise(x*.15,z*.15)*4));
  else if(w[0]=="e"){const ex=(x-w[1]*30)/w[3],ez=(z+hole.D*w[2])/w[4];v=1-smooth(.8,1.05,Math.hypot(ex,ez)+noise(x*.09,z*.09)*.22)}
  else if(w[0]=="river"){const zc=-hole.D*w[1]+Math.sin(x*.05)*7;v=1-smooth(w[2]-2,w[2]+2,Math.abs(z-zc))}
  else if(w[0]=="side")v=smooth(w[2]-3,w[2]+2,x*w[1]+Math.sin(z*.08)*4)*(z<-18?1:0)*(z>-hole.D-45?1:0);
  if(v>m)m=v}
 return m*smooth(hole.gr+1.5,hole.gr+4,dg)}
const greenDist=(x,z)=>Math.hypot(x-hole.cx,z-hole.cz);
function greenY(x,z){const d=greenDist(x,z),R=hole.gr;
 if(hole.bowl){const r=Math.min(d,R+3);return hole.e+.2*(Math.sqrt(r*r+.01))+.22*Math.max(0,Math.min(d,R+6)-R)-Math.max(0,d-R-6)*.2}
 const r2=(x-hole.pin[0])**2+(z-hole.pin[1])**2;
 return hole.e+hole.depth*(1-Math.exp(-r2/(2*hole.s*hole.s)))+.006*(z-hole.pin[1])*-1+.05*Math.sin(x*.3+hole.n)*smooth(4,9,Math.sqrt(r2))}
function height(x,z){
 const D=hole.D,dg=greenDist(x,z),R=hole.gr;
 let y=(noise(x*.035+hole.n*7,z*.035)-.5)*3.4+(noise(x*.11,z*.11)-.5)*.8;
 y+=smooth(26,70,Math.abs(x))*5*noise(x*.02+3,z*.02);
 const along=smooth(0,1,-z/D);
 y=y*smooth(6,20,Math.hypot(x,z))+hole.e*smooth(.35,.95,along)*(1-smooth(30,70,dg-R));
 const edge=hole.bowl?greenY(hole.cx+R,hole.cz):hole.e+(hole.bowl?0:hole.depth);
 const rim=hole.bowl?R+6:R+1;if(dg<R+14){const gy=dg<=rim?greenY(x,z):lerp(greenY(hole.cx+(x-hole.cx)*rim/dg,hole.cz+(z-hole.cz)*rim/dg),y,smooth(rim,rim+8,dg));y=gy}
 for(const b of hole.bunk){const d=Math.hypot(x-(hole.cx+b[0]),z-(hole.cz+b[1]));if(d<b[2]*1.2)y-=.75*(1-smooth(b[2]*.55,b[2]*1.15,d))}
 const w=waterMask(x,z);if(w>0)y=lerp(y,Math.min(y,WL-2.2),smooth(0,.8,w));
 else if(dg>R+1)y=Math.max(y,hole.water.length?WL+.6:-30);
 if(Math.hypot(x,z)<5)y=0;
 return y}
function surface(x,z){const dg=greenDist(x,z),y=height(x,z);
 if(y<WL-.02&&waterMask(x,z)>.05)return "water";
 if(dg<=hole.gr)return "green";
 for(const b of hole.bunk)if(Math.hypot(x-(hole.cx+b[0]),z-(hole.cz+b[1]))<b[2])return "bunker";
 if(dg<hole.gr+3)return "fringe";
 return Math.abs(x)<13+noise(z*.08,1)*7&&z<8&&z>-hole.D?"fairway":"rough"}
const normal=(x,z)=>{const e=.15,dx=(height(x+e,z)-height(x-e,z))/(2*e),dz=(height(x,z+e)-height(x,z-e))/(2*e),l=Math.hypot(dx,1,dz);return[-dx/l,1/l,-dz/l,dx,dz]};
/* ---------- ball physics ---------- */
const BOUNCE={green:[.3,.5],fringe:[.3,.55],fairway:[.36,.62],rough:[.22,.4],bunker:[.04,.1],water:[0,0]};
const ROLL={green:.75,fringe:1.6,fairway:2,rough:4.5,bunker:9,water:9};
const ANGLE=34*Math.PI/180;
function newBall(speed,dir,wind){return{p:[0,height(0,0)+.03,0],v:[-Math.sin(dir)*speed*Math.cos(ANGLE),speed*Math.sin(ANGLE),-Math.cos(dir)*speed*Math.cos(ANGLE)],w:wind,state:"air",t:0,hitGreen:false,first:null,end:null,events:[],minPin:1e9,spin:clamp(1.25-(speed-25)*.014,.45,1),fwd:[-Math.sin(dir),-Math.cos(dir)]}}
function integrate(b,dt){
 if(b.end)return;b.t+=dt;const p=b.p,v=b.v,pin=hole.pin;
 const near=Math.hypot(p[0]-pin[0],p[2]-pin[1]);
 if(b.state=="air"){
  const rx=v[0]-b.w[0],ry=v[1],rz=v[2]-b.w[1],s=Math.hypot(rx,ry,rz),k=.0042,hs=Math.hypot(rx,rz);
  v[0]-=k*s*rx*dt;v[2]-=k*s*rz*dt;v[1]+=(-G-k*s*ry+.0021*hs*hs)*dt;
  p[0]+=v[0]*dt;p[1]+=v[1]*dt;p[2]+=v[2]*dt;
  const gy=height(p[0],p[2]);
  if(p[1]<=gy+.02){
   const sf=surface(p[0],p[2]);
   if(sf=="water"){if(p[1]<=WL){p[1]=WL;return finish(b,"water")}return}
   p[1]=gy+.02;
   if(!b.first)b.first=[p[0],p[2]];
   const n=normal(p[0],p[2]);let vn=v[0]*n[0]+v[1]*n[1]+v[2]*n[2];
   const off=Math.hypot(p[0]-pin[0],p[2]-pin[1]);
   if(sf=="green"){b.hitGreen=true}
   if(off<CUP&&sf=="green")return hole_in(b);
   b.events.push([sf,p[0],p[1],p[2],Math.abs(vn)]);
   const[e,f]=BOUNCE[sf];
   const tx=v[0]-vn*n[0],ty=v[1]-vn*n[1],tz=v[2]-vn*n[2];
   const kf=f,ke=e;
   v[0]=tx*kf-ke*vn*n[0];v[1]=ty*kf-ke*vn*n[1];v[2]=tz*kf-ke*vn*n[2];
   const grip={green:1,fringe:.7,fairway:.5}[sf]||0,along=v[0]*b.fwd[0]+v[2]*b.fwd[1],bite=Math.min(Math.max(0,along),3.2*b.spin*grip);v[0]-=b.fwd[0]*bite;v[2]-=b.fwd[1]*bite;
   if(Math.abs(vn)*ke<.9){b.state="roll";v[1]=0}
  }
 }else{
  const sf=surface(p[0],p[2]);if(sf=="water"){return finish(b,"water")}
    if(sf=="green")b.hitGreen=true;
  const n=normal(p[0],p[2]),gx=n[3],gz=n[4];let dec=ROLL[sf],s=Math.hypot(v[0],v[2]);
  const slope=G*5/7*Math.hypot(gx,gz),pull=4.2*b.spin*({green:1,fringe:.6,fairway:.4}[sf]||0);
  v[0]-=b.fwd[0]*pull*dt;v[2]-=b.fwd[1]*pull*dt;b.spin*=Math.exp(-dt*2.2);s=Math.hypot(v[0],v[2]);
  if(s<=dec*dt&&slope<dec&&pull<dec)return finish(b,"rest");
  const f=s>dec*dt?(s-dec*dt)/s:0;v[0]=v[0]*f-G*5/7*gx*dt;v[2]=v[2]*f-G*5/7*gz*dt;
  const ox=p[0],oz=p[2];p[0]+=v[0]*dt;p[2]+=v[2]*dt;p[1]=height(p[0],p[2])+.02;
  const ex=p[0]-ox,ez=p[2]-oz,t=clamp(((pin[0]-ox)*ex+(pin[1]-oz)*ez)/(ex*ex+ez*ez||1),0,1),off=Math.hypot(ox+ex*t-pin[0],oz+ez*t-pin[1]);
  if(off<CUP){const sp=Math.hypot(v[0],v[2]);if(sp<3.2*(1-.6*(off/CUP)**2))return hole_in(b);
   if(!b.lip){b.lip=true;const a=(off/CUP)*.9*(hash(b.t,1)<.5?-1:1),c=Math.cos(a),sn=Math.sin(a),x=v[0];v[0]=(x*c-v[2]*sn)*.65;v[2]=(x*sn+v[2]*c)*.65;b.events.push(["lip",p[0],p[1],p[2],1])}}
  if(b.t>45)return finish(b,"rest")
 }
 b.minPin=Math.min(b.minPin,near);
 if(Math.abs(p[0])>170||p[2]<-hole.D-150||p[2]>60||b.t>50)finish(b,"ob");
}
function hole_in(b){b.p=[hole.pin[0],height(hole.pin[0],hole.pin[1]),hole.pin[1]];finish(b,"qio")}
function finish(b,why){b.end=why}
/* speed needed for a given carry on flat ground with no wind */
const CARRY=(()=>{const t=[];for(let s=10;s<=75;s+=1){let x=0,y=0,vx=s*Math.cos(ANGLE),vy=s*Math.sin(ANGLE);for(let i=0;i<4000;i++){const sp=Math.hypot(vx,vy),dt=.005;const ax=-.0042*sp*vx,ay=-G-.0042*sp*vy+.0021*vx*vx;vx+=ax*dt;vy+=ay*dt;x+=vx*dt;y+=vy*dt;if(y<0)break}t.push([x,s])}return t})();
const speedFor=c=>{let i=1;while(i<CARRY.length-1&&CARRY[i][0]<c)i++;const[a,s0]=CARRY[i-1],[b,s1]=CARRY[i];return lerp(s0,s1,(c-a)/(b-a))};
const maxCarry=()=>hole.D*1.3+8,minCarry=()=>hole.D*.55;
/* ---------- renderer ---------- */
const R=new THREE.WebGLRenderer({canvas:$("c"),antialias:true,powerPreference:"high-performance"});
R.setPixelRatio(Math.min(1.75,devicePixelRatio||1));R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(58,1,.1,2500);
const hemi=new THREE.HemisphereLight(0xffffff,0x3b5a2a,.6),sun=new THREE.DirectionalLight(0xffffff,1);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.05;const sc=sun.shadow.camera;sc.left=sc.bottom=-55;sc.right=sc.top=55;sc.near=10;sc.far=400;
scene.add(hemi,sun,sun.target);scene.fog=new THREE.Fog(0xbfd9ee,180,900);
const lin=c=>new THREE.Color(c).convertSRGBToLinear();
/* time of day: morning -> noon -> golden -> sunset */
const DAY=[{t:0,top:"#4f93d6",hor:"#f7dcc0",sun:"#ffe2b8",el:18,az:-60,i:1.05,fog:"#d9dcd8"},{t:.35,top:"#2f7fd8",hor:"#c8e6f7",sun:"#fff6e4",el:52,az:-30,i:1.15,fog:"#c4def0"},
 {t:.72,top:"#2b5f9e",hor:"#ffd08a",sun:"#ffc05a",el:20,az:35,i:1.2,fog:"#e8c59c"},{t:1,top:"#223a72",hor:"#ff9a5c",sun:"#ff8a3c",el:10,az:22,i:1.15,fog:"#d99a86"}];
function dayAt(t){let i=1;while(i<DAY.length-1&&DAY[i].t<t)i++;const a=DAY[i-1],b=DAY[i],k=clamp((t-a.t)/(b.t-a.t),0,1),C=x=>new THREE.Color(a[x]).lerp(new THREE.Color(b[x]),k);
 return{top:C("top"),hor:C("hor"),sun:C("sun"),fog:C("fog"),el:lerp(a.el,b.el,k)*Math.PI/180,az:lerp(a.az,b.az,k)*Math.PI/180,i:lerp(a.i,b.i,k)}}
const skyU={top:{value:new THREE.Color()},hor:{value:new THREE.Color()},sunC:{value:new THREE.Color()},sunD:{value:new THREE.Vector3(0,1,0)},time:{value:0}};
const NOISE=`float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p*=2.03;a*=.5;}return s;}
vec3 sky(vec3 d,float clouds){float y=max(d.y,0.);vec3 c=mix(hor,top,pow(y,.55));float s=max(dot(d,sunD),0.);c+=sunC*(pow(s,900.)*2.+pow(s,18.)*.35+pow(s,3.)*.1);
 if(clouds>0.&&d.y>.02){vec2 uv=d.xz/(d.y+.12)*1.5+vec2(time*.008,0.);float k=smoothstep(.45,.78,fbm(uv));c=mix(c,mix(vec3(1.),sunC,.45)*(.82+.3*pow(s,4.)),k*smoothstep(.02,.2,d.y)*.85);}return c;}`;
const skyMesh=new THREE.Mesh(new THREE.SphereGeometry(1600,32,20),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:skyU,
 vertexShader:`varying vec3 vd;void main(){vd=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform vec3 top,hor,sunC,sunD;uniform float time;varying vec3 vd;${NOISE}void main(){gl_FragColor=vec4(sky(normalize(vd),1.),1.);}`}));
scene.add(skyMesh);
const waterMat=new THREE.ShaderMaterial({transparent:true,uniforms:skyU,vertexShader:`varying vec3 wp;void main(){vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`uniform vec3 top,hor,sunC,sunD;uniform float time;varying vec3 wp;${NOISE}
 void main(){vec2 p=wp.xz;float e=.15,t=time*.6;
  #define W(q) (fbm((q)*.35+vec2(t*.35,t*.2))+.5*fbm((q)*1.1-vec2(t*.5,t*.1)))
  float a=W(p),dx=W(p+vec2(e,0.))-a,dz=W(p+vec2(0.,e))-a;vec3 n=normalize(vec3(-dx*1.3,1.,-dz*1.3)),v=normalize(cameraPosition-wp),r=reflect(-v,n);r.y=abs(r.y);
  float fr=.12+.88*pow(1.-max(dot(n,v),0.),4.);vec3 deep=vec3(.02,.22,.25);vec3 c=mix(deep,sky(r,1.),clamp(fr+.2,0.,1.));c+=sunC*pow(max(dot(r,sunD),0.),160.)*1.6;
  float d=length(cameraPosition-wp);c=mix(c,hor,smoothstep(250.,800.,d));gl_FragColor=vec4(c,.94);}`});
/* textures drawn in code */
function canvasTex(n,draw,rep){const c=document.createElement("canvas");c.width=c.height=n;draw(c.getContext("2d"),n);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(rep)t.repeat.set(rep,rep);t.anisotropy=R.capabilities.getMaxAnisotropy();return t}
const speck=(g,n,base,amp,count,len)=>{g.fillStyle=base;g.fillRect(0,0,n,n);let s=9;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<count;i++){const v=Math.round(255-amp+r()*amp*2);g.fillStyle=`rgba(${v},${v},${v},.5)`;g.fillRect(r()*n,r()*n,1,1+r()*len)}};
const detail=canvasTex(256,(g,n)=>speck(g,n,"#d8d8d8",80,9000,3),90);
const dimple=canvasTex(256,(g,n)=>{g.fillStyle="#fff";g.fillRect(0,0,n,n);for(let y=0;y<16;y++)for(let x=0;x<16;x++){const cx=x*16+(y%2)*8+4,cy=y*16+8,gr=g.createRadialGradient(cx,cy,1,cx,cy,7);gr.addColorStop(0,"#777");gr.addColorStop(1,"#fff");g.fillStyle=gr;g.beginPath();g.arc(cx,cy,7,0,7);g.fill()}});
const std=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:lin(c),roughness:.9,metalness:0},o));
/* ---------- world ---------- */
let world,ballM,flag,flagCloth,golfer,mates=[],trail,trailPts=[],aimDots,party=null,puffs=[];
function mesh(geo,mat,x,y,z,parent){const m=new THREE.Mesh(geo,mat);m.position.set(x||0,y||0,z||0);(parent||world).add(m);return m}
function jitter(geo,a,seed){const p=geo.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+(hash(Math.round(x*50)+seed,Math.round((y+z*3)*50))-.5)*a;p.setXYZ(i,x*k,y*k,z*k)}geo.computeVertexNormals();return geo}
function merge(list){let pos=[],nor=[],col=[];for(const[g,c]of list){const n=g.index?g.toNonIndexed():g;pos.push(...n.attributes.position.array);nor.push(...n.attributes.normal.array);const C=lin(c);for(let i=0;i<n.attributes.position.count;i++)col.push(C.r,C.g,C.b)}
 const o=new THREE.BufferGeometry();o.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));o.setAttribute("normal",new THREE.Float32BufferAttribute(nor,3));o.setAttribute("color",new THREE.Float32BufferAttribute(col,3));return o}
const cyl=(a,b,h,y,s)=>new THREE.CylinderGeometry(a,b,h,s||6).translate(0,y,0),blob=(r,x,y,z,s)=>jitter(new THREE.IcosahedronGeometry(r,1),.35,s).translate(x,y,z);
const TREES={pine:()=>merge([[cyl(.2,.32,2,1),"#5b3d26"],[cyl(0,2,3.2,3,8),"#1f5a36"],[cyl(0,1.6,2.8,4.6,8),"#276a3d"],[cyl(0,1.1,2.4,6.1,8),"#327c46"]]),
 park:()=>merge([[cyl(.22,.34,3,1.5),"#6a4a30"],[blob(2,0,4.2,0,1),"#3d8a35"],[blob(1.5,1.3,3.6,.4,2),"#4a9a3a"],[blob(1.4,-1.2,3.8,-.3,3),"#327a30"],[blob(1.2,.1,5.5,.2,4),"#5aa843"]]),
 sakura:()=>merge([[cyl(.18,.3,2.6,1.3),"#5a3b32"],[blob(1.7,0,3.8,0,5),"#f6a9c4"],[blob(1.3,1.2,3.4,.3,6),"#ffc2d6"],[blob(1.2,-1.1,3.5,-.3,7),"#ea8fb2"],[blob(1,0,5,.2,8),"#ffd6e4"]]),
 palm:()=>{const l=[[cyl(.14,.28,6,3),"#9a7a4e"]];for(let i=0;i<8;i++){const g=new THREE.ConeGeometry(.55,3.6,4);g.scale(1,1,.14);g.rotateZ(-Math.PI/2);g.translate(1.7,0,0);g.rotateZ(-.28-(i%2)*.18);g.rotateY(i*Math.PI/4);g.translate(0,6,0);l.push([g,i%2?"#3f9a3c":"#57ad45"])}l.push([blob(.35,0,5.85,0,9),"#7a5a30"]);return merge(l)}};
function instanced(geo,mat,items,cast){const im=new THREE.InstancedMesh(geo,mat,items.length),d=new THREE.Object3D();items.forEach((it,i)=>{d.position.set(it[0],it[1],it[2]);d.rotation.set(0,it[4]||0,0);d.scale.setScalar(it[3]);d.updateMatrix();im.setMatrixAt(i,d.matrix);if(it[5])im.setColorAt(i,it[5])});im.castShadow=!!cast;im.receiveShadow=false;im.frustumCulled=false;world.add(im);return im}
function golferMesh(shirt,cap,pants){const g=new THREE.Group(),skin=std("#d99a6c"),sh=std(shirt),pa=std(pants),dark=std("#20252b"),P=(geo,m,x,y,z,par)=>{const o=mesh(geo,m,x,y,z,par||g);o.castShadow=true;return o};
 for(const x of[-.14,.14]){P(new THREE.CylinderGeometry(.09,.075,.82,10),pa,x,.47,0);P(new THREE.BoxGeometry(.16,.09,.3),std("#f4f4f4"),x,.05,.05)}
 P(new THREE.CylinderGeometry(.19,.17,.16,12),pa,0,.9,0);
 const torso=new THREE.Group();torso.position.y=.88;g.add(torso);P(new THREE.CylinderGeometry(.23,.18,.62,12),sh,0,.31,0,torso);P(new THREE.SphereGeometry(.23,14,10),sh,0,.6,0,torso).scale.set(1.1,.55,.8);
 P(new THREE.CylinderGeometry(.065,.075,.1,10),skin,0,.76,0,torso);P(new THREE.SphereGeometry(.155,18,14),skin,0,.94,0,torso);P(new THREE.SphereGeometry(.165,16,10,0,6.3,0,1.45),std(cap),0,.97,0,torso);P(new THREE.BoxGeometry(.18,.025,.16),std(cap),0,1.0,.17,torso);
 const arm=new THREE.Group();arm.position.set(0,.56,0);torso.add(arm);for(const s of[-1,1]){const a=P(new THREE.CylinderGeometry(.055,.042,.66,8),skin,s*.14,-.27,.12,arm);a.rotation.z=s*.42;a.rotation.x=-.4}
 P(new THREE.CylinderGeometry(.012,.012,1,6),std("#cfd6de",{metalness:.8,roughness:.3}),0,-1.02,.36,arm).rotation.x=-.2;P(new THREE.BoxGeometry(.16,.07,.09),dark,.05,-1.52,.46,arm);
 g.userData={arm,torso};return g}
function disposeWorld(){if(!world)return;scene.remove(world);world.traverse(o=>{o.geometry&&o.geometry.dispose();if(o.material&&o.material!==waterMat)o.material.dispose()})}
const STREAKS=90,SEG=7,windGeo=new THREE.BufferGeometry();windGeo.setAttribute("position",new THREE.BufferAttribute(new Float32Array(STREAKS*SEG*6),3));
const windLines=new THREE.LineSegments(windGeo,new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.6,depthWrite:false,toneMapped:false}));windLines.frustumCulled=false;scene.add(windLines);
const gust=Array.from({length:STREAKS},(_,i)=>[hash(i,21)*44,hash(i,22),hash(i,23)*64,hash(i,24)*6.28]);
function blow(dt){const w=windOf(h),on=w.s>0&&phase!="menu"&&!greenView;windLines.visible=on;if(!on)return;
 const ux=w.v[0]/w.s,uz=w.v[1]/w.s,cx=phase=="fly"?shot.p[0]:0,cz=phase=="fly"?shot.p[2]-6:-22,base=Math.max(height(0,0),0),len=1.2+w.s*1.1,a=windGeo.attributes.position.array,wrap=(v,n)=>((v%n)+n)%n-n/2;let k=0;
 for(const g of gust){g[0]+=ux*w.s*4.5*dt;g[2]+=uz*w.s*4.5*dt;const x=cx+wrap(g[0],44),z=cz+wrap(g[2],64),y=base+.8+g[1]*11;
  for(let i=0;i<SEG;i++)for(const t of[i/SEG,(i+1)/SEG]){const wave=Math.sin(t*7+g[3]-time*6)*.28*t;a[k++]=x-ux*len*t-uz*wave*.4;a[k++]=y+wave;a[k++]=z-uz*len*t+ux*wave*.4}}
 windGeo.attributes.position.needsUpdate=true}
function setDay(t){const d=dayAt(t),dir=new THREE.Vector3(Math.sin(d.az)*Math.cos(d.el),Math.sin(d.el),-Math.cos(d.az)*Math.cos(d.el));
 skyU.top.value.copy(d.top);skyU.hor.value.copy(d.hor);skyU.sunC.value.copy(d.sun);skyU.sunD.value.copy(dir);
 sun.color.copy(d.sun).convertSRGBToLinear();sun.intensity=d.i*1.35;scene.fog.color.copy(d.fog).convertSRGBToLinear();hemi.color.copy(d.hor).lerp(new THREE.Color("#ffffff"),.4).convertSRGBToLinear();
 /* key light comes from the side and behind so faces stay lit */
 const ldir=new THREE.Vector3(dir.x*.9+.45,Math.max(.42,dir.y),.45).normalize();sun.userData.dir=ldir}
function build(){disposeWorld();world=new THREE.Group();scene.add(world);party=null;puffs=[];const n=hole.n,D=hole.D,cz=hole.cz;setDay(n/17);
 /* ground */
 const zmin=cz-110,zmax=45,w=240,sx=200,sz=Math.round((zmax-zmin)/1.15),geo=new THREE.PlaneGeometry(w,zmax-zmin,sx,sz);geo.rotateX(-Math.PI/2);geo.translate(0,0,(zmin+zmax)/2);
 const pos=geo.attributes.position,col=new Float32Array(pos.count*3),c=new THREE.Color();
 for(let i=0;i<pos.count;i++){const x=pos.getX(i),z=pos.getZ(i),y=height(x,z),sf=surface(x,z),m=noise(x*.07,z*.07);pos.setY(i,sf=="green"?y-.12:y);
  if(hole.water.length&&(sf=="water"||y<WL+.1))c.set("#4d5a3c");else if(sf=="bunker")c.set("#ead9a6").offsetHSL(0,0,(m-.5)*.07);else if(sf=="fringe"||sf=="green")c.set("#4fae3c");
  else if(sf=="fairway")c.set(Math.floor((z+x*.15)/7)&1?"#58ad3a":"#4b9d33");else c.set("#2f7a2c").offsetHSL((noise(x*.02,z*.02)-.5)*.05,0,(m-.5)*.1);
  if(hole.water.length&&y<WL+.45&&y>=WL+.1)c.set("#cdbb8a");
  c.convertSRGBToLinear();col.set([c.r,c.g,c.b],i*3)}
 geo.setAttribute("color",new THREE.BufferAttribute(col,3));geo.computeVertexNormals();
 mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,map:detail,roughness:1,metalness:0})).receiveShadow=true;
 /* green: fine polar disk with mowing pattern */
 const Rg=hole.gr,rings=36,seg=80,gp=[],guv=[],gi=[];
 for(let i=0;i<=rings;i++)for(let j=0;j<=seg;j++){const r=Rg*i/rings,a=j/seg*6.2832,x=hole.cx+Math.cos(a)*r,z=cz+Math.sin(a)*r;gp.push(x,height(x,z)+.004,z);guv.push((x-hole.cx)/8,(z-cz)/8)}
 for(let i=0;i<rings;i++)for(let j=0;j<seg;j++){const a=i*(seg+1)+j,b=a+seg+1;gi.push(a,a+1,b,b,a+1,b+1)}
 const gg=new THREE.BufferGeometry();gg.setAttribute("position",new THREE.Float32BufferAttribute(gp,3));gg.setAttribute("uv",new THREE.Float32BufferAttribute(guv,2));gg.setIndex(gi);gg.computeVertexNormals();
 const stripes=canvasTex(256,(g,s)=>{speck(g,s,"#62c247",0,0,0);for(let a=0;a<4;a++){g.fillStyle=a%2?"#5db944":"#68c64d";g.fillRect(a*64,0,64,s)}for(let i=0;i<5000;i++){g.fillStyle=i%2?"#ffffff14":"#00000014";g.fillRect(hash(i,1)*s,hash(i,2)*s,1,2)}});stripes.encoding=THREE.sRGBEncoding;
 mesh(gg,new THREE.MeshStandardMaterial({map:stripes,roughness:.95})).receiveShadow=true;
 /* water */
 if(hole.water.length){const wm=mesh(new THREE.PlaneGeometry(w,zmax-zmin),waterMat,0,WL,(zmin+zmax)/2);wm.rotation.x=-Math.PI/2}
 /* trees */
 const vmat=()=>new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true});
 const main=[],extra=[],other=hole.theme=="park"?"pine":"park";
 let s=n*97+13;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<6;i++)rnd();
 for(let i=0;i<2600&&main.length+extra.length<330;i++){const x=(rnd()-.5)*220,z=zmin+rnd()*(zmax-zmin);
  if(Math.abs(x)<25+rnd()*10&&z>cz-24&&z<20)continue;if(greenDist(x,z)<hole.gr+12)continue;const y=height(x,z);if(y<WL+.6||waterMask(x,z)>0)continue;
  (rnd()<.7?main:extra).push([x,y-.1,z,.75+rnd()*.75,rnd()*6])}
 instanced(TREES[hole.theme](),vmat(),main,true);instanced(TREES[other](),vmat(),extra,true);
 /* grass tufts, flowers, rocks */
 const tuft=merge([[new THREE.ConeGeometry(.05,.34,3).translate(0,.17,0),"#4c9a38"],[new THREE.ConeGeometry(.045,.28,3).rotateZ(.4).translate(-.09,.12,.02),"#5cab40"],[new THREE.ConeGeometry(.045,.3,3).rotateZ(-.4).translate(.09,.13,-.02),"#3f8a30"]]),tufts=[];
 for(let i=0;i<5000&&tufts.length<1500;i++){const x=(rnd()-.5)*70,z=(rnd()<.45?22-rnd()*55:cz+(rnd()-.5)*60);if(surface(x,z)!="rough"||Math.hypot(x,z)<6)continue;const y=height(x,z);if(y<WL+.2)continue;tufts.push([x,y-.03,z,.7+rnd()*.8,rnd()*6])}
 instanced(tuft,vmat(),tufts);
 const petals=["#ff5c8a","#ffd83b","#ffffff","#c77dff","#ff8a3c"].map(lin),flowers=[];
 for(let k=0;k<70&&flowers.length<900;k++){const front=k<14,x0=front?(k%2?1:-1)*(5+rnd()*8):(rnd()<.5?-1:1)*(hole.gr+5+rnd()*12),z0=front?-2-rnd()*16:cz+(rnd()-.5)*46,cc=petals[k%5];
  for(let j=0;j<14;j++){const x=x0+(rnd()-.5)*3.4,z=z0+(rnd()-.5)*3.4;const sf=surface(x,z);if(sf=="water"||sf=="green"||sf=="bunker"||sf=="fringe")continue;const y=height(x,z);if(y<WL+.3)continue;flowers.push([x,y+.14,z,1,0,cc])}}
 if(flowers.length)instanced(new THREE.IcosahedronGeometry(.11,0),new THREE.MeshStandardMaterial({roughness:.8}),flowers);
 const rocks=[];for(let i=0;i<900&&rocks.length<60;i++){const x=(rnd()-.5)*90,z=cz+40-rnd()*(D);const y=height(x,z);if(hole.water.length&&y>WL-.5&&y<WL+.45)rocks.push([x,y,z,.3+rnd()*.6,rnd()*6])}
 if(rocks.length)instanced(jitter(new THREE.IcosahedronGeometry(1,0),.5,4),std("#9a958a",{flatShading:true}),rocks,true);
 /* mountains and clubhouse */
 for(let i=0;i<22;i++){const a=i/22*6.283+rnd()*.2,d=640+rnd()*180,hh=70+rnd()*120,g=jitter(new THREE.ConeGeometry(150+rnd()*90,hh,9,3),.22,i);mesh(g,new THREE.MeshLambertMaterial({color:lin(["#4a7a6a","#5b8b8c","#6e93a8"][i%3]),flatShading:true}),Math.cos(a)*d,hh/2-25,cz/2+Math.sin(a)*d)}
 const house=new THREE.Group(),hx=-hole.gr-30,hz=cz-40;house.position.set(hx,Math.max(WL+1,height(hx,hz)),hz);world.add(house);mesh(new THREE.BoxGeometry(16,5,9),std("#f2ead8"),0,2.5,0,house).castShadow=true;const roof=mesh(new THREE.ConeGeometry(12.5,4,4),std("#a94a32",{flatShading:true}),0,7,0,house);roof.rotation.y=Math.PI/4;roof.scale.z=.65;for(let i=-3;i<=3;i++)mesh(new THREE.BoxGeometry(1.2,2,.1),std("#2a4a60",{roughness:.2,metalness:.4}),i*2.1,2,4.56,house);
 /* cup, flag */
 const[px,pz]=hole.pin,py=height(px,pz);mesh(new THREE.CircleGeometry(CUP,28),new THREE.MeshBasicMaterial({color:0x050505}),px,py+.02,pz).rotation.x=-Math.PI/2;
 const rim=mesh(new THREE.RingGeometry(CUP,CUP+.03,28),new THREE.MeshBasicMaterial({color:0xffffff}),px,py+.021,pz);rim.rotation.x=-Math.PI/2;
 flag=new THREE.Group();flag.position.set(px,py,pz);world.add(flag);mesh(new THREE.CylinderGeometry(.035,.035,2.6,8),std("#fafafa"),0,1.3,0,flag).castShadow=true;
 flagCloth=mesh(new THREE.PlaneGeometry(1.1,.66,10,4).translate(.55,0,0),std("#f2c318",{side:THREE.DoubleSide,emissive:lin("#3a2a00")}),0,2.25,0,flag);flagCloth.userData.base=flagCloth.geometry.attributes.position.array.slice();
 /* tee */
 const tc=TEES[me.tee].c;mesh(new THREE.CylinderGeometry(4.6,5,.12,32),std("#57b23f",{map:stripes}),0,-.05,0).receiveShadow=true;
 for(const x of[-2.2,2.2])mesh(new THREE.SphereGeometry(.17,14,10),std(tc,{roughness:.35}),x,.16,-.4).castShadow=true;
 golfer=golferMesh("#1f9d4d","#f2c318","#f4f4f4");golfer.position.set(-.78,0,.05);golfer.rotation.y=Math.PI/2;world.add(golfer);
 mates=[golferMesh("#2468c8","#ffffff","#2e3440"),golferMesh("#e8563f","#20252b","#d9d4c4")];mates[0].position.set(-3.4,0,1.4);mates[0].rotation.y=2.2;mates[1].position.set(4.4,0,2.8);mates[1].rotation.y=-2.3;mates.forEach(m=>world.add(m));
 ballM=mesh(new THREE.SphereGeometry(1,28,20),new THREE.MeshStandardMaterial({color:0xffffff,bumpMap:dimple,bumpScale:.05,roughness:.35,emissive:0x222222}),0,.03,0);ballM.castShadow=true;
 const tg=new THREE.BufferGeometry();tg.setAttribute("position",new THREE.BufferAttribute(new Float32Array(900*3),3));tg.setDrawRange(0,0);trail=new THREE.Line(tg,new THREE.LineBasicMaterial({color:0xfff2a0,transparent:true,opacity:.95}));trail.frustumCulled=false;world.add(trail);
 decorate();aimDots=[];for(let i=0;i<14;i++){const m=mesh(new THREE.SphereGeometry(.07+i*.012,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85-i*.045}));aimDots.push(m)}
}
/* ---------- banners, mowed logo, green grid ---------- */
const IMG={};for(const k of["qg","qio","qa"]){IMG[k]=new Image();IMG[k].src=LOGO[k]}
const imgReady=k=>IMG[k].complete?Promise.resolve():new Promise(r=>IMG[k].addEventListener("load",r,{once:true}));
function bannerTex(kind){const c=document.createElement("canvas");c.width=1024;c.height=384;const g=c.getContext("2d"),t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;
 const text=(s,y,px,col)=>{g.fillStyle=col;g.font="900 italic "+px+"px system-ui,sans-serif";g.textAlign="center";g.fillText(s,512,y,980)},box=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 const draw=()=>{box(0,0,1024,384,kind==1?"#fff":"#0a4a2e");box(0,0,1024,16,"#f5b90f");box(0,368,1024,16,"#f5b90f");
  if(kind==1){const fit=(im,x,w,h)=>{const k=Math.min(w/im.width,h/im.height);g.drawImage(im,x+(w-im.width*k)/2,60+(h-im.height*k)/2,im.width*k,im.height*k)};fit(IMG.qg,40,440,170);fit(IMG.qio,544,440,170);text("Daftar di Q Access · aktif H+1",322,58,"#0a4a2e")}
  else if(kind==0){text("QiO · Q IN ONE",105,76,"#fff");text("Rp50 JUTA",255,160,"#ffd83b");text("per Hole in One",338,64,"#fff")}
  else if(kind==2){text("Rp40 juta CASH",135,104,"#ffd83b");text("+ 10.000 QPoint",250,96,"#fff");text("Klaim berkali-kali",340,56,"#ffd83b")}
  else{const[a,b,d]={3:["MEMBER","Rp900 RIBU","non-member Rp1,1 juta / tahun"],4:["AKTIF H+1","DAFTAR DULU","di aplikasi Q Access"],5:["ACCIDENT BENEFIT","up to Rp25 JT","S&K berlaku"],6:["KLAIM","MAKS. 7 HARI","sertifikat lapangan · min. 3 pemain"]}[kind];text(a,112,86,"#fff");text(b,246,142,"#ffd83b");text(d,338,56,"#fff")}t.needsUpdate=true};
 draw();if(kind==1)Promise.all([imgReady("qg"),imgReady("qio")]).then(draw);return t}
let greenGrid;
function board(x,z,ry,w,kind,lift){const y=Math.max(height(x,z),WL),g=new THREE.Group(),bh=w*.375;g.position.set(x,y,z);g.rotation.y=ry;world.add(g);
 mesh(new THREE.PlaneGeometry(w,bh),new THREE.MeshBasicMaterial({map:bannerTex(kind),toneMapped:false}),0,bh/2+lift,.08,g);mesh(new THREE.BoxGeometry(w+.14,bh+.14,.1),std("#e8e2d0"),0,bh/2+lift,0,g).castShadow=true;
 for(const s of[-1,1])mesh(new THREE.CylinderGeometry(.06,.06,lift*2+.2,8),std("#d9d4c4"),s*w*.38,0,0,g)}
function paint(x,z,dw,dh,lines,opacity){const c=document.createElement("canvas");c.width=1024;c.height=512;const g=c.getContext("2d");g.textAlign="center";g.textBaseline="middle";
 for(const[t,y,px,col]of lines){g.font="900 italic "+px+"px system-ui,sans-serif";g.lineWidth=px*.07;g.strokeStyle="#0f5c1c";g.strokeText(t,512,y,990);g.fillStyle=col;g.fillText(t,512,y,990)}
 const tex=new THREE.CanvasTexture(c);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=R.capabilities.getMaxAnisotropy();
 const geo=new THREE.PlaneGeometry(dw,dh,36,36);geo.rotateX(-Math.PI/2);geo.translate(x,0,z);const p=geo.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,Math.max(height(p.getX(i),p.getZ(i)),WL)+.05);geo.computeVertexNormals();
 mesh(geo,new THREE.MeshLambertMaterial({map:tex,transparent:true,opacity,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3})).receiveShadow=true}
function decorate(){const R_=hole.gr,cz=hole.cz,out=hole.bowl?R_+9:R_+7;
 /* tee area: two boards that rotate their message from hole to hole, plus paint on the fairway */
 const set=[[0,4],[3,2],[5,6],[4,0]][hole.n%4];board(-4.3,-11,.3,3.5,set[0],.55);board(4.3,-11,-.3,3.5,set[1],.55);
 paint(0,-27,11,17,[["QiO",170,290,"#ffd83b"],["Rp50 JUTA",400,170,"#ffffff"]],.82);
 [[0,-(R_+9),0,11],[-out,-3,.55,8],[out,-3,-.55,8]].forEach(([dx,dz,ry,w],i)=>{const x=hole.cx+dx,z=cz+dz,y=Math.max(height(x,z),WL),g=new THREE.Group(),bh=w*.375;g.position.set(x,y,z);g.rotation.y=ry;world.add(g);
  mesh(new THREE.PlaneGeometry(w,bh),new THREE.MeshBasicMaterial({map:bannerTex(i==0?0:i==1?1:2),toneMapped:false}),0,bh/2+.9,.08,g);mesh(new THREE.BoxGeometry(w+.2,bh+.2,.1),std("#e8e2d0"),0,bh/2+.9,0,g).castShadow=true;
  for(const s of[-1,1])mesh(new THREE.CylinderGeometry(.09,.09,2.4,8),std("#d9d4c4"),s*w*.38,0,0,g)});
 /* logo mowed into the front of the green in a darker grass */
 const c=document.createElement("canvas");c.width=512;c.height=256;const g=c.getContext("2d");g.font="900 italic 220px system-ui,sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillStyle="#1f7a26";g.fillText("QiO",256,136);g.lineWidth=7;g.strokeStyle="#e9ffd0";g.strokeText("QiO",256,136);
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;
 const dw=R_*1.2,dh=R_*.62,geo=new THREE.PlaneGeometry(dw,dh,40,20);geo.rotateX(-Math.PI/2);geo.translate(hole.cx,0,cz+R_*.52);const p=geo.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,height(p.getX(i),p.getZ(i))+.03);geo.computeVertexNormals();
 mesh(geo,new THREE.MeshLambertMaterial({map:t,transparent:true,opacity:.78,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})).receiveShadow=true;
 /* contour grid: red = high, blue = low */
 const lp=[],lc=[],col=new THREE.Color();let lo=1e9,hi=-1e9;const pts=[];
 const inside=(x,z)=>greenDist(x,z)<R_-.1,add=(x,z)=>{const y=height(x,z);lo=Math.min(lo,y);hi=Math.max(hi,y);pts.push([x,y+.045,z])};
 for(let a=-R_;a<=R_;a+=1.5)for(let b=-R_;b<R_;b+=.5){if(inside(hole.cx+a,cz+b)&&inside(hole.cx+a,cz+b+.5)){add(hole.cx+a,cz+b);add(hole.cx+a,cz+b+.5)}if(inside(hole.cx+b,cz+a)&&inside(hole.cx+b+.5,cz+a)){add(hole.cx+b,cz+a);add(hole.cx+b+.5,cz+a)}}
 for(const q of pts){lp.push(...q);col.setHSL(.62*(1-clamp((q[1]-.045-lo)/(hi-lo||1),0,1)),.95,.5);lc.push(col.r,col.g,col.b)}
 const lg=new THREE.BufferGeometry();lg.setAttribute("position",new THREE.Float32BufferAttribute(lp,3));lg.setAttribute("color",new THREE.Float32BufferAttribute(lc,3));
 greenGrid=new THREE.LineSegments(lg,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.3,toneMapped:false}));world.add(greenGrid)}
/* ---------- maps ---------- */
function drawCourse(g,w,h_){const zmax=12,zmin=hole.cz-hole.gr-14,k=h_/(zmax-zmin),half=w/k/2,cell=4;
 for(let py=0;py<h_;py+=cell)for(let px=0;px<w;px+=cell){const x=(px+cell/2)/k-half,z=zmin+(py+cell/2)/k,sf=surface(x,z);g.fillStyle={water:"#2b8fd0",green:"#8fe36f",fringe:"#5cbc47",fairway:"#4aa63a",bunker:"#f0dc9e",rough:"#245f2a"}[sf];g.fillRect(px,py,cell,cell)}
 const S=(x,z)=>[(x+half)*k,(z-zmin)*k],dot=(x,z,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(...S(x,z),r,0,7);g.fill()};
 g.strokeStyle="#fff";g.lineWidth=2;g.setLineDash([5,5]);g.beginPath();g.moveTo(...S(0,0));const D=Math.hypot(...hole.pin)*1.08;g.lineTo(...S(-Math.sin(aim)*D,-Math.cos(aim)*D));g.stroke();g.setLineDash([]);
 dot(0,0,w/30,TEES[me.tee].c);dot(hole.pin[0],hole.pin[1],w/30,"#e8312f")}
function drawGreen(g,n){const R_=hole.gr,cz=hole.cz,k=n/(2*R_+2),cell=4,at=(px,py)=>[hole.cx+px/k-R_-1,cz+py/k-R_-1];let lo=1e9,hi=-1e9;
 for(let a=0;a<40;a++)for(let b=0;b<40;b++){const x=hole.cx+(a/39*2-1)*R_,z=cz+(b/39*2-1)*R_;if(greenDist(x,z)<=R_){const y=height(x,z);lo=Math.min(lo,y);hi=Math.max(hi,y)}}
 g.clearRect(0,0,n,n);for(let py=0;py<n;py+=cell)for(let px=0;px<n;px+=cell){const[x,z]=at(px+2,py+2);if(greenDist(x,z)>R_)continue;const t=clamp((height(x,z)-lo)/(hi-lo||1),0,1),band=Math.floor(t*10);g.fillStyle="hsl("+Math.round(220*(1-band/10))+",70%,"+(band%2?46:52)+"%)";g.fillRect(px,py,cell,cell)}
 g.strokeStyle="#fff";g.lineWidth=1.6;for(let a=-R_+2;a<R_;a+=2.6)for(let b=-R_+2;b<R_;b+=2.6){const x=hole.cx+a,z=cz+b;if(greenDist(x,z)>R_-1)continue;const nn=normal(x,z),gx=nn[3],gz=nn[4],m=Math.hypot(gx,gz);if(m<.008)continue;
  const px=(a+R_+1)*k,py=(b+R_+1)*k,l=Math.min(16,6+m*70),ux=-gx/m,uz=-gz/m,qx=px+ux*l,qy=py+uz*l;g.beginPath();g.moveTo(px,py);g.lineTo(qx,qy);g.moveTo(qx-ux*5-uz*3.5,qy-uz*5+ux*3.5);g.lineTo(qx,qy);g.lineTo(qx-ux*5+uz*3.5,qy-uz*5-ux*3.5);g.stroke()}
 const px=(hole.pin[0]-hole.cx+R_+1)*k,py=(hole.pin[1]-cz+R_+1)*k;g.fillStyle="#000";g.beginPath();g.arc(px,py,7,0,7);g.fill();g.strokeStyle="#fff";g.lineWidth=3;g.stroke()}
let greenView=false;
function openMap(){if(phase!="aim")return;const dy=Math.round((height(...hole.pin)-height(0,0))*10)/10;
 modal(logos()+"<h2>Hole "+(h+1)+" · "+esc(hole.name)+"</h2><p>"+Math.round(Math.hypot(...hole.pin))+" m · "+(dy>0?"naik ":"turun ")+Math.abs(dy)+" m</p><canvas id='bm' width='240' height='300'></canvas><p style='margin-bottom:0'><b>Kontur green</b> (tee di bawah)<br>Merah tinggi, biru rendah, panah menunjuk turun.</p><canvas id='bm2' width='300' height='300' style='display:block;margin:6px auto;max-width:100%'></canvas>",
  [["Lihat green 3D 🔍",()=>{greenView=true;say("Ketuk layar untuk kembali")}],["Kembali",()=>{},"ghost"]]);
 drawCourse($("bm").getContext("2d"),240,300);drawGreen($("bm2").getContext("2d"),300)}
function openCard(){if(phase!="aim")return;const rows=Array.from({length:18},(_,i)=>{const r=results[i];return"<tr class='"+(r&&r.qio?"q":"")+"'><td>"+(i+1)+"</td><td style='text-align:left'>"+HOLES[i].name+"</td><td>"+(!r?(i==h?"main":"-"):r.qio?"QiO ⛳":r.why=="water"?"air":r.why=="ob"?"OB":r.d.toFixed(1)+" m")+"</td></tr>"}).join("");
 modal(logos()+"<h2>Skorcard · "+nqio()+" QiO</h2><p>"+results.filter(Boolean).length+" dari 18 hole selesai</p><table><tr><th>Hole</th><th style='text-align:left'>Nama</th><th>Hasil</th></tr>"+rows+"</table>",[["Kembali",()=>{}]])}
/* ---------- particles & celebration ---------- */
function puff(x,y,z,color,count,up,spread,size){const ps=[];for(let i=0;i<count;i++){const m=mesh(new THREE.SphereGeometry(size,6,4),new THREE.MeshBasicMaterial({color:lin(color),transparent:true}),x,y,z),a=Math.random()*6.283,r=Math.random()*spread;ps.push({m,v:[Math.cos(a)*r,up*(.4+Math.random()*.6),Math.sin(a)*r],life:1.1})}puffs.push(...ps)}
function celebrate(){const[px,pz]=hole.pin,py=height(px,pz),g=new THREE.Group();g.position.set(px,py,pz);world.add(g);const items=[],cols=["#ffd83b","#ff5c8a","#38c6ff","#7ddc4a","#c77dff","#ff8a3c","#ffffff"],B=c=>new THREE.MeshBasicMaterial({color:lin(c),side:THREE.DoubleSide});
 for(let i=0;i<10;i++){const o=new THREE.Group(),m=B(cols[i%7]);g.add(o);mesh(new THREE.SphereGeometry(.2,12,9),m,0,0,0,o).scale.set(1,.9,1.4);for(const x of[-.09,.09]){mesh(new THREE.SphereGeometry(.07,8,6),B("#ffffff"),x,.09,.22,o);mesh(new THREE.SphereGeometry(.035,6,5),B("#111111"),x,.09,.29,o)}mesh(new THREE.ConeGeometry(.07,.18,6),B("#ff9f1c"),0,0,.36,o).rotation.x=Math.PI/2;
  const wings=[-1,1].map(sd=>{const p=new THREE.Group();o.add(p);mesh(new THREE.SphereGeometry(.2,8,6),m,sd*.3,0,0,p).scale.set(1.4,.08,.8);return p});items.push({o,wings,i,bird:true})}
 for(let i=0;i<220;i++){const o=mesh(new THREE.PlaneGeometry(.14,.09),B(cols[i%7]),0,0,0,g);items.push({o,i,conf:true,v:[Math.cos(i*2.4)*(.5+(i%11)*.22),5+(i%7)*.9,Math.sin(i*2.4)*(.5+(i%11)*.22)]})}
 for(let f=0;f<5;f++){const col=cols[f],cx=(f-2)*4,cy=8+(f%3)*2.5,cz2=-4-(f%2)*3;for(let i=0;i<46;i++){const o=mesh(new THREE.SphereGeometry(.11,5,4),new THREE.MeshBasicMaterial({color:lin(col),transparent:true}),cx,cy,cz2,g),u=(i/46)*2-1,a=i*2.39996,r=Math.sqrt(1-u*u);items.push({o,fw:f,c:[cx,cy,cz2],d:[Math.cos(a)*r,u,Math.sin(a)*r]})}}
 party={g,items,t:0}}
function animateParty(dt){if(party){const t=party.t+=dt;for(const p of party.items){const o=p.o;
   if(p.bird){const q=Math.max(0,t-p.i*.12),a=p.i*.63+q*2.2,r=Math.min(2.2,q*1.3);o.visible=q>0;o.position.set(Math.cos(a)*r,Math.min(q*2,3)+Math.sin(q*3+p.i)*.2,Math.sin(a)*r);o.rotation.y=-a;p.wings[0].rotation.z=Math.sin(t*20+p.i)*.7;p.wings[1].rotation.z=-p.wings[0].rotation.z}
   else if(p.conf){const q=t%3.2;o.position.set(p.v[0]*q*.8,Math.max(.02,p.v[1]*q-3*q*q),p.v[2]*q*.8);o.rotation.set(q*7+p.i,q*5,p.i)}
   else{const q=(t-p.fw*.35)%2.2;o.visible=t>p.fw*.35&&q<1.5;const r=4.5*(1-Math.exp(-q*2.6));o.position.set(p.c[0]+p.d[0]*r,p.c[1]+p.d[1]*r-q*q*1.1,p.c[2]+p.d[2]*r);o.material.opacity=clamp(1.5-q,0,1)}}}
 for(let i=puffs.length-1;i>=0;i--){const p=puffs[i];p.life-=dt;p.v[1]-=7*dt;p.m.position.x+=p.v[0]*dt;p.m.position.y+=p.v[1]*dt;p.m.position.z+=p.v[2]*dt;p.m.material.opacity=clamp(p.life,0,1);if(p.life<=0){world.remove(p.m);p.m.geometry.dispose();p.m.material.dispose();puffs.splice(i,1)}}}
const flash=()=>{const e=$("flash");e.classList.remove("on");void e.offsetWidth;e.classList.add("on")};
/* ---------- sound ---------- */
let ac;function noiseBurst(dur,freq,vol,type,delay){if(muted)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();const n=Math.floor(ac.sampleRate*dur),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,type?1:3);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type="bandpass";f.frequency.value=freq;f.Q.value=type?.6:3;g.gain.value=vol;s.connect(f).connect(g).connect(ac.destination);s.start(ac.currentTime+(delay||0))}catch(e){}}
function tone(f,dur,delay,vol){if(muted||!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+delay;o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+dur)}
/* filtered noise with a moving pitch, and short pitched blips */
function audio(){ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state!="running")ac.resume();return ac}
/* iPhone silences web audio in silent mode unless the page says it is playing media */
try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch(e){}
function sweep(f0,f1,dur,vol,q,type,delay){if(muted||!ac)return;const t=ac.currentTime+(delay||0),n=Math.ceil(ac.sampleRate*dur),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
 const src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();src.buffer=b;f.type=type||"bandpass";f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);
 g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(vol,t+dur*(f1>f0?.8:.08));g.gain.exponentialRampToValueAtTime(.001,t+dur);src.connect(f).connect(g).connect(ac.destination);src.start(t)}
function blip(f0,f1,dur,vol,type,delay,at){if(muted||!ac)return;const t=at||ac.currentTime+(delay||0),o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+dur+.02)}
/* bouncy background tune, synthesised so the game stays one file: 4 bars of C Am F G in eighth notes */
const TUNE=[76,0,79,76,72,0,74,76, 81,0,76,72,69,0,72,76, 77,0,81,77,72,74,77,0, 79,77,74,71,67,0,71,74],BASS=[48,45,41,43],midi=m=>440*Math.pow(2,(m-69)/12);
let beat=0,beatAt=0;
function bgm(){if(!ac||muted||document.hidden||ac.state!="running"){beatAt=0;return}const E=.22,soft=phase=="fly"||phase=="swing"?.35:1;
 if(beatAt<ac.currentTime)beatAt=ac.currentTime+.05;
 while(beatAt<ac.currentTime+.35){const i=beat%32,bar=i>>3,n=TUNE[i],swing_=i%2?.035:0,at=beatAt+swing_;
  if(n){blip(midi(n),midi(n),.19,.05*soft,"triangle",0,at);blip(midi(n+12),midi(n+12),.07,.018*soft,"sine",0,at)}
  if(i%2==0)blip(midi(BASS[bar]+(i%4?7:0))*1.06,midi(BASS[bar]+(i%4?7:0)),.17,.09*soft,"sine",0,at);
  else blip(1250,900,.04,.022*soft,"square",0,at);
  if(i==31)blip(320,960,.2,.05*soft,"sine",0,at);
  beat++;beatAt+=E}}
setInterval(bgm,90);
for(const ev of["pointerdown","keydown","touchend","click"])document.addEventListener(ev,()=>{try{audio()}catch(e){}},true);
const sfx={swoosh(){sweep(260,3400,.42,.55,1.3)},
 hit(){sweep(6000,2500,.045,1,.8,"highpass");blip(2300,1500,.06,.5,"square");blip(1150,820,.11,.45,"triangle");blip(190,55,.14,.7,"sine");sweep(3200,500,.8,.3,1.1,"bandpass",.04)},land(sf){noiseBurst(.12,sf=="bunker"?900:380,.4)},water(){noiseBurst(.6,700,.5,1)},lip(){tone(900,.15,0,.2)},
 qio(){noiseBurst(.08,1500,.4);[523,659,784,1047,1319].forEach((f,i)=>tone(f,.5,.12*i,.22));noiseBurst(2.2,1100,.35,1,.3);for(let i=0;i<5;i++)noiseBurst(.3,300+i*90,.5,0,.6+i*.35)}};
/* ---------- play ---------- */
const windOf=n=>{const s=HOLES[n].wind,a=hash(n,11)*6.283;return{s,a,v:[Math.sin(a)*s,-Math.cos(a)*s]}};
function loadHole(){greenView=false;hole=makeHole(h,me.tee);build();aim=Math.atan2(-hole.pin[0],-hole.pin[1]);shot=null;drag=null;phase="intro";introT=0;startClock();trailPts=[];$("big").style.display="none";camSnap=true;
 say("Hole "+(h+1)+" · "+hole.name+" (ketuk untuk lewati)");hud()}
let introT=0,camSnap=true,camPos=new THREE.Vector3(),camLook=new THREE.Vector3();
function say(t){$("msg").style.display=t?"block":"none";$("msg").textContent=t}
const clubFor=d=>d<95?"Pitching Wedge":d<110?"Iron 9":d<122?"Iron 8":d<134?"Iron 7":d<147?"Iron 6":d<160?"Iron 5":d<175?"Hybrid":"Wood 5";
function hud(){$("hH").textContent=h+1+"/18";$("hQ").textContent=nqio();if(!hole)return;
 $("strip").innerHTML=Array.from({length:18},(_,i)=>{const r=results[i];return"<span class='"+(r?(r.qio?"q":"x"):"")+(i==h?" now":"")+"'>"+(i+1)+"</span>"}).join("");
 {const n=nqio(),el=$("reward"),f=v=>v.toLocaleString("id-ID");el.innerHTML="<span>TOTAL REWARD</span><b>Rp"+f(n*50)+" juta*</b><i>"+(n?"Rp"+f(n*CASH)+" jt cash + "+f(n*QPT)+" QPoint":"belum ada QiO")+(n?"<br><em>Hole "+qholes().join(", ")+"</em>":"")+"<br>*hanya simulasi</i>";
  if(n>+(el.dataset.n||0)){el.classList.remove("bump");void el.offsetWidth;el.classList.add("bump")}el.dataset.n=n}
 {const m=$("map").getContext("2d");drawCourse(m,176,264)}const[px,pz]=hole.pin,d=Math.hypot(px,pz),dy=height(px,pz)-height(0,0),w=windOf(h);
 $("info").innerHTML="<b>"+Math.round(d)+" m</b><br>"+(Math.abs(dy)<.8?"Datar":dy>0?"▲ naik "+Math.round(dy)+" m":"▼ turun "+Math.round(-dy)+" m")+"<br>Tee "+TEES[me.tee].n;
 const rel=w.a+aim;$("arrow").style.transform="rotate("+rel+"rad)";$("arrow").style.display="block";$("wtext").textContent=w.s?"Angin "+w.s.toFixed(1)+" m/s":"Tanpa angin";if(!w.s)$("arrow").style.display="none";
 const to=Math.atan2(-px,-pz),off=Math.tan(clamp(aim-to,-1,1))*d;
 $("club").innerHTML="<b>"+clubFor(d+dy)+"</b> · "+esc(hole.name)+"<br>Arah: "+(Math.abs(off)<.8?"lurus ke pin":Math.round(Math.abs(off))+" m "+(off>0?"kiri":"kanan")+" pin")}
function swing(carry,dev){const w=windOf(h),dir=aim-clamp(dev,-25,25)*.14*Math.PI/180;shot=newBall(speedFor(carry),dir,w.v);shot.dir=dir;shot.ev=0;shot.clock=0;phase="swing";shot.swingT=0;try{audio();sfx.swoosh()}catch(e){}say("")}
function endShot(){const b=shot,d=Math.hypot(b.p[0]-hole.pin[0],b.p[2]-hole.pin[1]),qio=b.end=="qio";phase="done";results[h]={qio,d:qio?0:d,why:b.end,green:b.hitGreen};stopClock();hud();
 if(qio){celebrate();sfx.qio();$("big").textContent="QiO!";$("big").style.display="block";say("");setTimeout(certificate,4200)}
 else{const why=b.end=="water"?"Masuk air 💦":b.end=="ob"?"Out of bounds":b.hitGreen||surface(b.p[0],b.p[2])=="green"?"Di green, "+d.toFixed(1)+" m dari pin":d.toFixed(1)+" m dari pin";say("");setTimeout(()=>modal("<h2>"+why+"</h2><p>"+(d<3?"Aduh, tipis sekali!":"Belum QiO di hole ini.")+"</p><p>QiO sejauh ini: <b>"+nqio()+"</b></p>",[[h<17?"Hole berikutnya ▶":"Lihat hasil ▶",next]]),1300)}}
function certificate(){const d=new Date().toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"});
 modal("<div class='cert'><p>SERTIFIKAT HOLE IN ONE*</p><h3>Q Valley Golf Club <small>(lapangan fiktif)</small></h3><b>"+esc(me.name)+"</b><p>Hole "+(h+1)+" · Par 3 · "+Math.round(Math.hypot(...hole.pin))+" m · Tee "+TEES[me.tee].n+"</p><p>Saksi flight: "+me.mates.join(" & ")+"<br>"+d+"</p><p><i>*Ini hanya simulasi</i></p></div>"+
 "<div class='tiles'><div class='tile'><b>Rp"+CASH+" juta*</b><span>Cash</span></div><div class='tile'><b>10.000</b><span>QPoint (= Rp10 juta)</span></div></div><p>📱 Di dunia nyata: ajukan klaim lewat <b>Q Access</b> paling lambat <b>7 hari</b>, sertakan sertifikat dari lapangan.</p><p class='note'>*Ini hanya simulasi: bukan sertifikat asli dan reward tidak bisa diklaim</p>",[[h<17?"Hole berikutnya ▶":"Lihat hasil ▶",next]])}
function next(){if(h<17){h++;loadHole()}else finale()}
function modal(html,buttons){$("card").innerHTML=html;for(const[label,fn,cls]of buttons){const b=document.createElement("button");b.className="go "+(cls||"");b.textContent=label;b.onclick=()=>{$("modal").classList.remove("on");fn()};$("card").appendChild(b)}$("modal").classList.add("on");$("modal").scrollTop=0}
const logos=()=>"<div class='logos'><img alt='QGolf' src='"+LOGO.qg+"'><i></i><img alt='QiO Q in One' src='"+LOGO.qio+"'><i></i><img alt='Q Access' src='"+LOGO.qa+"'></div>";
function pick(sel,fn){$("card").querySelectorAll(sel).forEach(b=>b.onclick=()=>{fn(b);$("card").querySelectorAll(sel).forEach(x=>x.classList.toggle("on",x===b))})}
const KEYS=[38824418,655101174,2492929533],hashKey=t=>{let x=2166136261;for(const c of t.toLowerCase().replace(/\s+/g,""))x=Math.imul(x^c.charCodeAt(0),16777619)>>>0;return x};
function launch(){phase="menu";modal(logos()+"<h1>QiO<br><em>Challenge</em></h1><p><b>18 tee shot. Rp50 juta per Hole in One*</b><br>Masukkan password untuk join.</p><form id='gate' autocomplete='off'><input id='pw' type='password' placeholder='Password' aria-label='Password' autocapitalize='none' autocorrect='off' spellcheck='false'><button class='go' type='submit'>Join ▶</button></form><p id='pwNote' role='alert' style='min-height:1.4em;margin:6px 0 0'></p><p class='note'>*Ini hanya simulasi</p>",[]);
 $("gate").onsubmit=e=>{e.preventDefault();if(KEYS.includes(hashKey($("pw").value))){$("pw").blur();menu()}else{$("pwNote").textContent="Password salah, coba lagi.";$("pw").select()}}}
function menu(){phase="menu";modal(logos()+"<h1>18 kesempatan.<br><em>Berapa QiO kamu?</em></h1><p><b>Rp50 juta per Hole in One</b><br>Rp40 juta cash + 10.000 QPoint · klaim berkali-kali</p><input id='nm' maxlength='22' placeholder='Nama kamu' value=\""+esc(me.name)+"\"><div class='row'><button class='opt g' data-v='m'>Pria</button><button class='opt g' data-v='f'>Wanita</button></div><div class='row'><button class='opt m' data-v='1'>Member QGolf<small>Rp900 ribu / tahun</small></button><button class='opt m' data-v='0'>Non-member<small>Rp1,1 juta / tahun</small></button></div><small id='idn' style='margin-top:8px'></small><p class='note'>*Ini hanya simulasi promosi, bukan game berhadiah. Peluang QiO di sini jauh lebih besar daripada di lapangan asli.</p>",[["Daftar QiO (simulasi) ▶",register]]);
 $("nm").oninput=e=>me.name=e.target.value;const note=()=>$("idn").textContent=me.member?"Member QGolf tidak perlu kirim ID lagi.":"Non-member menyiapkan KTP atau paspor saat daftar asli. Game ini tidak meminta data ID apa pun.";
 pick(".g",b=>me.g=b.dataset.v);pick(".m",b=>{me.member=b.dataset.v=="1";note()});$("card").querySelector(".g[data-v='"+me.g+"']").classList.add("on");$("card").querySelector(".m[data-v='"+(me.member?1:0)+"']").classList.add("on");note()}
function register(){me.name=me.name.trim()||"Golfer";if(!allowed(me.g).includes(me.tee)||me.g=="f"&&me.tee=="putih")me.tee=me.g=="f"?"ladies":"putih";try{localStorage.setItem("qiome",JSON.stringify(me))}catch(e){}
 modal(logos()+"<h2 style='font-size:28px;margin-top:22px'>🌙 … 🌅</h2><p>Pendaftaran terkirim. QiO aktif paling cepat <b>keesokan harinya</b>, setelah disetujui.</p>",[["Lompat ke besok ▶",active]])}
function active(){const a=new Date();a.setDate(a.getDate()+1);const z=new Date(a);z.setFullYear(z.getFullYear()+1);z.setDate(z.getDate()-1);const f=d=>d.toLocaleDateString("id-ID",{day:"2-digit",month:"short",year:"numeric"});
 modal(logos()+"<h2>✅ QiO kamu sudah aktif</h2><p>Halo <b>"+esc(me.name)+"</b>, paket Q in One kamu aktif.</p><ul><li>📅 Berlaku <b>"+f(a)+" – "+f(z)+"</b></li><li>⛳ Semua lapangan golf resmi di Indonesia, reguler maupun turnamen</li><li>🏆 Rp50 juta per QiO di par 3 standar</li><li>🛟 Accident benefit <b>up to Rp25 juta</b> (S&amp;K berlaku)</li></ul><p class='note'>*Ini hanya simulasi</p>",[["Ke lapangan ▶",flight]])}
function flight(){const opts=allowed(me.g);
 modal("<h2>Flight kamu siap</h2><p><b>"+esc(me.name)+"</b> + "+me.mates.join(" + ")+" (3 pemain)</p><p style='margin-bottom:0'>Pilih tee box. Boleh mundur, tidak boleh dimajukan.</p><div class='row' style='flex-wrap:wrap'>"+opts.map(k=>"<button class='opt t' data-v='"+k+"' style='min-width:45%'><span style='display:inline-block;width:11px;height:11px;border-radius:50%;background:"+TEES[k].c+";border:1px solid #fff'></span> "+TEES[k].n+"</button>").join("")+"</div><ul><li>👥 Minimal 3 pemain, termasuk yang QiO</li><li>🚫 Tanpa modifikasi tee box</li><li>📜 Ada sertifikat dari lapangan</li><li>⏱️ Klaim lewat Q Access maksimal 7 hari</li></ul><p><b>Cara pukul:</b> geser ke samping atau ◀ ▶ untuk membidik. Tarik ke bawah untuk power, lalu usap lurus ke atas.</p>",[["Tee off ▶",()=>{results=[];h=0;used=0;loadHole()}]]);
 pick(".t",b=>me.tee=b.dataset.v);$("card").querySelector(".t[data-v='"+me.tee+"']").classList.add("on")}
const qholes=()=>results.map((r,i)=>r&&r.qio?i+1:0).filter(Boolean);
function finale(){phase="menu";const n=nqio(),best=results.filter(r=>!r.qio&&r.why=="rest").map(r=>r.d).sort((a,b)=>a-b)[0],f=v=>v.toLocaleString("id-ID");
 modal(logos()+"<h2>"+esc(me.name)+", kamu dapat</h2><div class='total'>"+n+" × QiO</div><div class='which'>"+(n?"<span>QiO di hole</span>"+qholes().map(x=>"<b>"+x+"</b>").join(""):"<span>Belum ada QiO</span>")+"</div><p>dari 18 kesempatan · "+clock(elapsed())+(best!=null?" · terdekat lainnya "+best.toFixed(1)+" m":"")+"</p><div class='tiles'><div class='tile'><b>Rp"+f(n*CASH)+" juta</b><span>Cash</span></div><div class='tile'><b>"+f(n*QPT)+"</b><span>QPoint (= Rp"+f(n*10)+" juta)</span></div></div><div class='tile' style='margin-top:8px'><span>Total nilai reward</span><div class='total'>Rp"+f(n*50)+" juta*</div></div><p>🛟 Plus accident benefit <b>up to Rp25 juta</b></p><div class='holes'>"+Array.from({length:18},(_,i)=>"<span class='"+(results[i]&&results[i].qio?"q":"")+"'>"+(i+1)+"</span>").join("")+"</div><p class='note'>*Ini hanya simulasi, tidak bisa diklaim</p><small>Manfaat asli berlaku selama QiO aktif dan seluruh persyaratan klaim terpenuhi. Pajak hadiah ditanggung pemenang.</small>",
 [["📸 Share ke Instastory",share],["Daftar QiO di Q Access →",()=>{modal(logos()+"<h2>Get QiO on Q Access</h2><p>Buka aplikasi <b>Q Access</b> (Play Store / App Store), pilih <b>QIO Membership</b>.</p><p>Member Rp900 ribu · Non-member Rp1,1 juta per tahun.<br>Aktif paling cepat H+1, jadi daftar sebelum tee off.</p>",[["Kembali ke hasil",finale]])}],["Main lagi",menu,"ghost"]])}
/* ---------- instagram story card, 1080 x 1920 ---------- */
function storyCanvas(){const c=document.createElement("canvas");c.width=1080;c.height=1920;const g=c.getContext("2d"),n=nqio(),f=v=>v.toLocaleString("id-ID");
 /* backdrop: the course itself */
 R.render(scene,camera);const src=$("c"),k=Math.max(1080/src.width,1920/src.height);g.drawImage(src,(1080-src.width*k)/2,(1920-src.height*k)/2,src.width*k,src.height*k);
 const sh=g.createLinearGradient(0,0,0,1920);sh.addColorStop(0,"#02160ee6");sh.addColorStop(.45,"#02160ea8");sh.addColorStop(1,"#02160ef2");g.fillStyle=sh;g.fillRect(0,0,1080,1920);
 const box=(x,y,w,h_,r,fill,stroke)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h_,r);g.arcTo(x+w,y+h_,x,y+h_,r);g.arcTo(x,y+h_,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=4;g.stroke()}},
 text=(t,y,px,col,style,x)=>{g.fillStyle=col;g.font=(style||"800")+" "+px+"px system-ui,-apple-system,sans-serif";g.textAlign="center";g.fillText(t,x||540,y,960)},
 logo=(im,x,y,w,h_)=>{const q=Math.min(w/im.width,h_/im.height);g.drawImage(im,x+(w-im.width*q)/2,y+(h_-im.height*q)/2,im.width*q,im.height*q)};
 /* keep the top and bottom clear for Instagram's own controls */
 box(110,170,860,150,34,"#fff");logo(IMG.qg,135,200,330,90);logo(IMG.qio,490,190,200,110);logo(IMG.qa,715,200,230,90);
 text("QiO CHALLENGE",410,46,"#fff");text(me.name,490,66,"#ffd83b","900 italic");
 text(n+" × QiO",690,190,"#fff","900 italic");text("Hole in One dari 18 hole · "+clock(elapsed()),755,38,"#d8e8df","600");
 /* 18 holes, the aced ones in gold */
 for(let i=0;i<18;i++){const x=90+(i%6)*154,y=810+Math.floor(i/6)*128,q=results[i]&&results[i].qio;box(x,y,130,106,22,q?"#ffd83b":"#ffffff1f",q?"#fff":null);text(String(i+1),y+(q?52:68),44,q?"#06301f":"#fff","900",x+65);if(q)text("QiO",y+90,30,"#06301f","900",x+65)}
 const list=qholes();
 if(!n)text("Belum ada QiO, coba lagi!",1235,44,"#fff","700");else if(list.length<=9)text("QiO di hole "+list.join(", "),1235,48,"#ffd83b","900");else{text("QiO di hole "+list.slice(0,9).join(", ")+",",1213,40,"#ffd83b","900");text(list.slice(9).join(", "),1262,40,"#ffd83b","900")}
 box(90,1285,900,330,40,"#04271af2","#ffd83b");text("TOTAL REWARD",1355,40,"#fff");text("Rp"+f(n*50)+" juta*",1480,124,"#ffd83b","900");text("Rp"+f(n*CASH)+" juta cash + "+f(n*QPT)+" QPoint",1548,40,"#fff","700");text("*Ini hanya simulasi, tidak bisa diklaim",1596,30,"#d8e8df","italic 600");
 text("Rp50 juta per QiO. Daftar di Q Access, aktif H+1.",1695,36,"#fff","700");
 return c}
let storyFile=null,storyUrl="",saver=null;
if(window.claude?.use)window.claude.use("downloads").then(d=>saver=d).catch(()=>{});
function share(){const c=storyCanvas();storyUrl=c.toDataURL("image/jpeg",.92);storyFile=null;
 try{const bin=atob(storyUrl.split(",")[1]),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);storyFile=new File([a],"qio-story.jpg",{type:"image/jpeg"})}catch(e){}
 modal("<h2>Story kamu</h2><img id='story' alt='Kartu hasil QiO Challenge' src='"+storyUrl+"'><p id='shareNote'><b>Tekan lama gambarnya</b> untuk simpan, lalu upload ke Instagram Story.</p>",[["Kembali ke hasil",finale,"ghost"]]);
 let can=false;try{can=!!(storyFile&&navigator.canShare&&navigator.canShare({files:[storyFile]}))}catch(e){}
 const b=document.createElement("button");b.className="go";b.textContent=can?"Bagikan ke Instagram Story ↗":"Simpan gambar ⬇";
 b.onclick=()=>{if(can)navigator.share({files:[storyFile]}).catch(e=>{if(e.name!="AbortError")$("shareNote").innerHTML="<b>Tekan lama gambarnya</b> untuk simpan, lalu upload ke Instagram Story."});
  else if(saver)saver.save({filename:"qio-story.jpg",data:storyFile}).catch(e=>{$("shareNote").innerHTML=e.code=="declined"?"Belum disimpan. Tekan tombolnya lagi kalau mau.":"<b>Tekan lama gambarnya</b> untuk simpan, lalu upload ke Instagram Story."});
  else{const a=document.createElement("a");a.href=storyUrl;a.download="qio-story.jpg";document.body.appendChild(a);a.click();a.remove()}};
 if(can||saver||!window.claude)$("card").insertBefore(b,$("card").querySelector(".go"));if(can)$("shareNote").innerHTML="Pilih <b>Instagram</b>, lalu <b>Story</b>. Atau tekan lama gambar untuk simpan."}
/* ---------- input ---------- */
const cv=$("c"),PULL=200;
cv.onpointerdown=e=>{if(greenView){greenView=false;say("");return}if(phase=="intro"){introT=99;return}if(phase!="aim")return;drag={x:e.clientX,y:e.clientY,aim,mode:null,pull:0,bx:0,by:0};cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!drag)return;const x=e.clientX,y=e.clientY,dx=x-drag.x,dy=y-drag.y;
 if(!drag.mode){if(Math.hypot(dx,dy)<14)return;drag.mode=dy>Math.abs(dx)?"swing":"aim"}
 if(drag.mode=="aim"){aim=drag.aim+dx*.0009;hud();return}
 if(dy>=drag.pull){drag.pull=Math.min(PULL,dy);drag.bx=x;drag.by=y}
 else if(dy<=0&&drag.pull>25){const dev=Math.atan2(x-drag.bx,drag.by-y)*180/Math.PI,c=carryAt(drag.pull);drag=null;swing(c,dev)}};
cv.onpointerup=cv.onpointercancel=()=>{if(drag&&drag.mode=="swing")say("Usap naik melewati titik awal untuk memukul");drag=null};
const carryAt=p=>lerp(minCarry(),maxCarry(),p/PULL);
const nudge=s=>{if(phase=="aim"){aim+=s*Math.atan(1/hole.D);hud()}};$("l").onclick=()=>nudge(1);$("r").onclick=()=>nudge(-1);
$("brand").innerHTML="<img alt='QGolf' src='"+LOGO.qg+"'><i></i><img alt='QiO' src='"+LOGO.qio+"'><i></i><img alt='Q Access' src='"+LOGO.qa+"'>";$("map").onclick=openMap;$("strip").onclick=openCard;
$("hM").onclick=()=>{muted=!muted;$("hM").textContent=muted?"🔇":"🔊"};
function padDraw(){const c=$("pad"),g=c.getContext("2d");g.clearRect(0,0,c.width,c.height);if(phase!="aim"||greenView)return;
 const d=Math.hypot(...hole.pin),x=c.width-30,y0=c.height-330,yOf=m=>y0+(m-minCarry())/(maxCarry()-minCarry())*PULL,pinY=yOf(d),cur=drag&&drag.mode=="swing"?drag.pull:null;
 g.fillStyle="#04271acc";g.fillRect(x-9,y0-6,18,PULL+12);g.fillStyle="#ffd83b";if(cur!=null)g.fillRect(x-6,y0,12,cur);
 g.fillStyle="#fff";g.fillRect(x-14,pinY-1.5,28,3);g.font="bold 12px system-ui";g.textAlign="right";g.shadowColor="#000";g.shadowBlur=4;g.fillText("pin "+Math.round(d)+" m",x-18,pinY+4);
 if(cur!=null){g.fillStyle="#ffd83b";g.font="bold 20px system-ui";g.textAlign="center";g.fillText(Math.round(carryAt(cur))+" m",drag.x,drag.y-34);g.strokeStyle="#fff9";g.lineWidth=2;g.setLineDash([6,6]);g.beginPath();g.moveTo(drag.x,drag.y-70);g.lineTo(drag.x,drag.y+PULL);g.stroke();g.setLineDash([]);g.beginPath();g.arc(drag.x,drag.y,12,0,7);g.stroke()}
 g.shadowBlur=0}
/* ---------- loop ---------- */
let W=1,Hh=1;function resize(){W=innerWidth;Hh=innerHeight;R.setSize(W,Hh,false);camera.aspect=W/Hh;camera.fov=W<Hh?62:48;camera.updateProjectionMatrix();$("pad").width=W;$("pad").height=Hh}
addEventListener("resize",resize);
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
let last=performance.now(),time=0;
function update(dt){time+=dt;skyU.time.value=time;
 let want,look,snap=camSnap,rate=4,lookRate=0;
 const[px,pz]=hole.pin,py=height(px,pz),D=Math.hypot(px,pz),f=[-Math.sin(aim),-Math.cos(aim)];
 if(phase=="intro"){introT+=dt;const k=smooth(0,3.2,introT),a=(1-k)*2.2;
  want=V3(lerp(px+Math.sin(a)*24,-f[0]*8,k),lerp(py+11,4.8,k),lerp(pz+Math.cos(a)*24,-f[1]*8,k));look=V3(lerp(px,f[0]*D*.7,k),lerp(py,py*.6-6.5,k),lerp(pz,f[1]*D*.7,k));snap=true;
  if(introT>=3.2){phase="aim";say(h==0?"Tarik ke bawah, lalu usap ke atas":"");hud()}}
 else if(phase=="aim"||phase=="menu"){want=V3(-f[0]*8,4.8,-f[1]*8);look=V3(f[0]*D*.6,py*.6-6.5,f[1]*D*.6);
  if(phase=="menu"){const a=time*.05;want=V3(px+Math.sin(a)*34,py+13,pz+Math.cos(a)*34);look=V3(px,py,pz);snap=camSnap}}
 else if(phase=="swing"){shot.swingT+=dt;want=camPos.clone();look=camLook.clone();want=V3(-f[1]*4.3-f[0]*2.4,.6,f[0]*4.3-f[1]*2.4);look=V3(-.3,1.15,0);rate=11;
  if(shot.swingT>.42){phase="fly";shot.apexT=0;sfx.hit();puff(0,.05,0,"#6fbf4a",34,4,3,.05);puff(0,.1,0,"#fff6b0",18,3,4,.035);flash()}}
 else if(phase=="fly"){const near=Math.hypot(shot.p[0]-px,shot.p[2]-pz);shot.clock+=dt*(shot.state=="roll"?1:1.25);
  while(shot.clock>0&&!shot.end){integrate(shot,1/120);shot.clock-=1/120;if(Math.floor(shot.t*40)!=shot.tr){shot.tr=Math.floor(shot.t*40);if(trailPts.length<900)trailPts.push(shot.p[0],shot.p[1]+.05,shot.p[2])}
    while(shot.ev<shot.events.length){const[sf,x,y,z,v]=shot.events[shot.ev++];if(sf=="lip")sfx.lip();else{sfx.land(sf);if(v>1.5)puff(x,y,z,sf=="bunker"?"#ead9a6":"#6fbf4a",sf=="bunker"?30:10,sf=="bunker"?3.5:2,1.6,.06)}}}
  trail.geometry.attributes.position.array.set(trailPts);trail.geometry.attributes.position.needsUpdate=true;trail.geometry.setDrawRange(0,trailPts.length/3);
  const b=shot.p,dir=[-Math.sin(shot.dir),-Math.cos(shot.dir)],back=near<25&&shot.p[1]-py<14?5:8;
  want=V3(b[0]-dir[0]*back,Math.max(b[1]+(near<25?2.4:2.8),height(b[0]-dir[0]*back,b[2]-dir[1]*back)+1.6),b[2]-dir[1]*back);look=V3(b[0]+dir[0]*2,b[1],b[2]+dir[1]*2);rate=7;
  if(shot.state=="roll")say(near.toFixed(1)+" m ke pin");else say("");
  const rising=shot.state=="air"&&!shot.first&&shot.v[1]>0;
  if(rising){const climb=clamp(shot.t/2,0,1),side=[-dir[1],dir[0]];
   want=V3(side[0]*(3-climb)-dir[0]*(1.6+climb*3),.65+climb*1.6,side[1]*(3-climb)-dir[1]*(1.6+climb*3));look=V3(b[0],b[1],b[2]);rate=4;lookRate=14;
   if((shot.spark=(shot.spark||0)+dt)>.035){shot.spark=0;puff(b[0],b[1],b[2],Math.random()<.5?"#ff8a00":"#ffc400",3,.7,.8,.09+b[1]*.006)}}
  else{shot.apexT+=dt;rate=lerp(2.2,7,clamp(shot.apexT/1.2,0,1));lookRate=rate+2}
  if(shot.end){if(shot.end=="water"){sfx.water();puff(b[0],WL+.1,b[2],"#dff6ff",50,5,2,.1)}endShot()}}
 else{const b=shot?shot.p:[px,py,pz];if(party){const a=Math.sin(party.t*.35)*.7;want=V3(px+Math.sin(a)*11,py+4.2,pz+Math.cos(a)*11);look=V3(px,py+3.2,pz)}else{const dir=[-Math.sin(shot?shot.dir:0),-Math.cos(shot?shot.dir:0)];want=V3(b[0]-dir[0]*8+dir[1]*2.5,Math.max(b[1],WL)+5,b[2]-dir[1]*8-dir[0]*2.5);look=V3((b[0]+px)/2,py,(b[2]+pz)/2)}rate=2.2}
 if(greenView&&phase=="aim"){want=V3(hole.cx,py+hole.gr*1.7,hole.cz+hole.gr*1.45);look=V3(hole.cx,py-1,hole.cz);rate=5}
 if(greenGrid)greenGrid.material.opacity=greenView?.95:.3;
 if(snap){camPos.copy(want);camLook.copy(look);camSnap=false}else{const k=1-Math.exp(-dt*rate);camPos.lerp(want,k);camLook.lerp(look,lookRate?1-Math.exp(-dt*lookRate):k)}
 camera.position.copy(camPos);camera.lookAt(camLook);skyMesh.position.copy(camPos);
 /* shadows follow the action */
 const focus=phase=="fly"||phase=="done"?V3(camLook.x,camLook.y,camLook.z):phase=="intro"||phase=="menu"?V3(px,py,pz):V3(0,0,-12);sun.target.position.copy(focus);sun.position.copy(focus).addScaledVector(sun.userData.dir,150);
 /* ball, golfer, flag */
 const bp=shot&&phase!="swing"?shot.p:[0,height(0,0)+.03,0],br=Math.max(.035,camera.position.distanceTo(V3(...bp))*(phase=="fly"&&shot.state=="air"&&!shot.first&&shot.v[1]>0?.009:.0045));ballM.position.set(bp[0],bp[1]+br*.7,bp[2]);ballM.scale.setScalar(br);ballM.rotation.x-=shot&&phase=="fly"?dt*14:0;
 ballM.visible=!(shot&&(shot.end=="water"||shot.end=="qio"&&phase=="done"));
 const u=golfer.userData;let rz=0,tw=0;if(drag&&drag.mode=="swing"){const k=drag.pull/PULL;rz=-k*2.4;tw=-k*.7}else if(phase=="swing"){const k=clamp(shot.swingT/.42,0,1);rz=lerp(-2.3,.0,k*k);tw=lerp(-.6,0,k)}else if(phase=="fly"||phase=="done"){rz=2.3;tw=.9}
 u.arm.rotation.z=rz;u.torso.rotation.y=tw;
 mates.forEach((m,i)=>{const cheer=party?Math.abs(Math.sin(time*7+i))*.35:0;m.position.y=cheer;m.userData.arm.rotation.x=party?-2.6:0});if(party){golfer.userData.arm.rotation.x=-2.6;golfer.userData.arm.rotation.z=0}else golfer.userData.arm.rotation.x=0;
 const fa=flagCloth.geometry.attributes.position,base=flagCloth.userData.base;for(let i=0;i<fa.count;i++){const x=base[i*3];fa.setZ(i,Math.sin(x*6-time*7)*.09*x)}fa.needsUpdate=true;const w=windOf(h);flagCloth.rotation.y=w.s?Math.atan2(-w.v[1],w.v[0]):.4;
 flag.visible=!(phase=="fly"&&Math.hypot(shot.p[0]-px,shot.p[2]-pz)<1.6&&shot.p[1]-py<1);
 /* aim line */
 const show=phase=="aim"&&!greenView;aimDots.forEach((m,i)=>{m.visible=show;if(show){const r=4+i*3.2,x=f[0]*r,z=f[1]*r;m.position.set(x,Math.max(height(x,z),WL)+.25,z)}});
 $("app").classList.toggle("cine",phase=="swing"||phase=="fly"&&shot.state=="air"&&!shot.first&&shot.v[1]>0);animateParty(dt);blow(dt);$("hT").textContent=clock(elapsed())}
function frame(now){const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;update(dt);R.render(scene,camera);padDraw();requestAnimationFrame(frame)}
resize();hole=makeHole(15,me.tee);h=15;build();h=0;launch();hole.n=15;
window.claude?.hot?.snapshot(()=>({h,results,used:elapsed(),me,playing:["intro","aim","swing","fly","done"].includes(phase)}));
const resume=d=>{if(!d||!d.playing)return;Object.assign(me,d.me);results=d.results;used=d.used;h=d.h;$("modal").classList.remove("on");if(results[h]){if(h<17)h++;else{finale();return}}loadHole()};
window.claude?.hot?.ready?window.claude.hot.ready(resume):resume(window.claude?.hot?.data);
requestAnimationFrame(frame);
