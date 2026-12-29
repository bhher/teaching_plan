"""모듈 2 · 7교시: K-평균 군집"""
import pandas as pd
from sklearn.datasets import load_iris
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans

iris = load_iris()
X = StandardScaler().fit_transform(iris.data)

kmeans = KMeans(n_clusters=3, random_state=42, n_init=10)
cluster = kmeans.fit_predict(X)

table = pd.crosstab(
    pd.Series(cluster, name="군집"),
    pd.Series(iris.target_names[iris.target], name="실제 품종"),
)
print(table)
